using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Win32;

namespace CatCursor3D
{
    public class AppSettings
    {
        public string pet = "orange-tabby";
        public string coatColor = "";
        public string accentColor = "";
        public double size = 0.75;
        public double chubbiness = 1.25;
        public double opacity = 1.0;
        public double followDistance = 72.0;
        public bool autoFadeNearCursor = true;
        public bool stickerOutline = true;
        public int outlineWidth = 5;
        public bool showShadow = true;
        public bool showBones = false;
        public string pointerStyle = "none";
        public bool soundEnabled = true;
        public double soundVolume = 0.45;
        public int fps = 60;
        public bool paused = false;
        public bool excludeFromCapture = false;
        public string followMode = "chase"; // "chase" | "bottom" | "attached"
        public bool musicReact = true;
        public string musicMood = "auto"; // "auto" | "happy" | "sad" | "rock"
        public bool movieReact = true;
        public string mediaMode = "auto"; // "auto" | "movie" | "music"
    }

    // ---- WINDOWS CORE AUDIO PEAK METER (Zero external DLLs, reads speaker output level 0..1!) ----
    [ComImport]
    [Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]
    internal class MMDeviceEnumeratorComObject { }

    [Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    internal interface IMMDeviceEnumerator
    {
        [PreserveSig]
        int EnumAudioEndpoints(int dataFlow, int dwStateMask, out IMMDeviceCollection ppDevices);
        [PreserveSig]
        int GetDefaultAudioEndpoint(int dataFlow, int role, out IMMDevice ppDevice);
    }

    [Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    internal interface IMMDeviceCollection
    {
        [PreserveSig]
        int GetCount(out uint pcDevices);
        [PreserveSig]
        int Item(uint nDevice, out IMMDevice ppDevice);
    }

    [Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    internal interface IMMDevice
    {
        [PreserveSig]
        int Activate(ref Guid iid, int dwClsCtx, IntPtr pActivationParams, [MarshalAs(UnmanagedType.IUnknown)] out object ppInterface);
    }

    [Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    internal interface IAudioMeterInformation
    {
        [PreserveSig]
        int GetPeakValue(out float pfPeak);
    }

    internal sealed class SystemAudioMeter : IDisposable
    {
        private IMMDeviceEnumerator _enumerator;
        private readonly List<IAudioMeterInformation> _meters = new List<IAudioMeterInformation>();
        private DateTime _lastRefresh = DateTime.MinValue;
        public string LastError = "";

        private void EnsureMeters()
        {
            if (_meters.Count > 0 && (DateTime.UtcNow - _lastRefresh).TotalSeconds < 3.5) return;
            ReleaseMeters();
            try
            {
                if (_enumerator == null)
                {
                    _enumerator = (IMMDeviceEnumerator)(new MMDeviceEnumeratorComObject());
                }
                Guid iid = new Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064");
                IMMDeviceCollection col;
                // eRender = 0, DEVICE_STATE_ACTIVE = 1 (scans ALL active speakers, headphones, Bluetooth, monitors!)
                int hr = _enumerator.EnumAudioEndpoints(0, 1, out col);
                if (hr == 0 && col != null)
                {
                    uint count;
                    if (col.GetCount(out count) == 0)
                    {
                        for (uint i = 0; i < count; i++)
                        {
                            IMMDevice dev;
                            if (col.Item(i, out dev) == 0 && dev != null)
                            {
                                object obj;
                                if (dev.Activate(ref iid, 23, IntPtr.Zero, out obj) == 0 && obj != null)
                                {
                                    _meters.Add((IAudioMeterInformation)obj);
                                }
                                Marshal.ReleaseComObject(dev);
                            }
                        }
                    }
                    Marshal.ReleaseComObject(col);
                }
                LastError = "";
            }
            catch (Exception ex)
            {
                LastError = ex.Message;
            }
            _lastRefresh = DateTime.UtcNow;
        }

        public float GetPeakLevel()
        {
            // Non-blocking: returns the latest value sampled on the background audio thread,
            // so the UI thread (which also services the low-level mouse hook) never stalls on COM calls.
            return _latestPeak;
        }

        private volatile float _latestPeak = 0f;
        private volatile bool _stopThread = false;
        private Thread _audioThread;

        public void Start()
        {
            if (_audioThread != null) return;
            _audioThread = new Thread(AudioLoop);
            _audioThread.IsBackground = true;
            _audioThread.Name = "CatCursor3D-AudioMeter";
            _audioThread.SetApartmentState(ApartmentState.MTA);
            _audioThread.Start();
        }

        private void AudioLoop()
        {
            try
            {
                while (!_stopThread)
                {
                    _latestPeak = ReadPeakInternal();
                    Thread.Sleep(15);
                }
            }
            catch { }
            finally
            {
                ReleaseMeters();
                if (_enumerator != null)
                {
                    try { Marshal.ReleaseComObject(_enumerator); } catch { }
                    _enumerator = null;
                }
            }
        }

        private float ReadPeakInternal()
        {
            try
            {
                EnsureMeters();
                float maxPeak = 0f;
                for (int i = 0; i < _meters.Count; i++)
                {
                    float pk;
                    if (_meters[i].GetPeakValue(out pk) == 0)
                    {
                        if (pk > maxPeak) maxPeak = pk;
                    }
                }
                return maxPeak < 0f ? 0f : (maxPeak > 1f ? 1f : maxPeak);
            }
            catch (Exception ex)
            {
                LastError = ex.Message;
                ReleaseMeters();
                return 0f;
            }
        }

        private void ReleaseMeters()
        {
            for (int i = 0; i < _meters.Count; i++)
            {
                try { Marshal.ReleaseComObject(_meters[i]); } catch { }
            }
            _meters.Clear();
        }

        public void Dispose()
        {
            _stopThread = true;
            if (_audioThread != null)
            {
                try { _audioThread.Join(400); } catch { }
                _audioThread = null;
            }
        }
    }

    internal static class Native
    {
        public const int WH_MOUSE_LL = 14;
        public const int WM_LBUTTONDOWN = 0x0201;
        public const int WM_RBUTTONDOWN = 0x0204;
        public const int WM_MBUTTONDOWN = 0x0207;
        public const int WM_MOUSEWHEEL = 0x020A;
        public const int WM_HOTKEY = 0x0312;

        public const uint MOD_CONTROL = 0x0002;
        public const uint MOD_SHIFT = 0x0004;
        public const uint VK_C = 0x43;

        public const int WS_EX_LAYERED = 0x80000;
        public const int WS_EX_TRANSPARENT = 0x20;
        public const int WS_EX_TOOLWINDOW = 0x80;
        public const int WS_EX_TOPMOST = 0x08;
        public const int WS_EX_NOACTIVATE = 0x08000000;

        public const uint WDA_NONE = 0x00000000;
        public const uint WDA_EXCLUDEFROMCAPTURE = 0x00000011;

        public static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);
        public const uint SWP_NOACTIVATE = 0x0010;
        public const uint SWP_SHOWWINDOW = 0x0040;

        [StructLayout(LayoutKind.Sequential)]
        public struct POINT { public int X; public int Y; }

        public delegate IntPtr LowLevelProc(int nCode, IntPtr wParam, IntPtr lParam);

        [DllImport("user32.dll", SetLastError = true)]
        public static extern bool SetProcessDpiAwarenessContext(IntPtr value);

        [DllImport("user32.dll")]
        public static extern bool GetCursorPos(out POINT lpPoint);

        [DllImport("user32.dll", SetLastError = true)]
        public static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);

        [DllImport("user32.dll", SetLastError = true)]
        public static extern bool UnregisterHotKey(IntPtr hWnd, int id);

        [DllImport("user32.dll", CharSet = CharSet.Auto, SetLastError = true)]
        public static extern IntPtr SetWindowsHookEx(int idHook, LowLevelProc lpfn, IntPtr hMod, uint dwThreadId);

        [DllImport("user32.dll", CharSet = CharSet.Auto, SetLastError = true)]
        [return: MarshalAs(UnmanagedType.Bool)]
        public static extern bool UnhookWindowsHookEx(IntPtr hhk);

        [DllImport("user32.dll", CharSet = CharSet.Auto, SetLastError = true)]
        public static extern IntPtr CallNextHookEx(IntPtr hhk, int nCode, IntPtr wParam, IntPtr lParam);

        [DllImport("kernel32.dll", CharSet = CharSet.Auto, SetLastError = true)]
        public static extern IntPtr GetModuleHandle(string lpModuleName);

        [StructLayout(LayoutKind.Sequential)]
        public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }

        [DllImport("user32.dll")]
        public static extern bool SetWindowDisplayAffinity(IntPtr hWnd, uint dwAffinity);

        [DllImport("user32.dll")]
        public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

        [DllImport("user32.dll")]
        public static extern IntPtr GetForegroundWindow();

        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);

        [DllImport("user32.dll")]
        public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);

        [DllImport("user32.dll")]
        public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);
    }

    internal sealed class HotkeyWindow : NativeWindow, IDisposable
    {
        private const int HOTKEY_ID = 9001;
        private readonly Action _onToggle;

        public HotkeyWindow(Action onToggle)
        {
            _onToggle = onToggle;
            CreateHandle(new CreateParams());
            Native.RegisterHotKey(Handle, HOTKEY_ID, Native.MOD_CONTROL | Native.MOD_SHIFT, Native.VK_C);
        }

        protected override void WndProc(ref Message m)
        {
            if (m.Msg == Native.WM_HOTKEY && m.WParam.ToInt32() == HOTKEY_ID)
            {
                if (_onToggle != null) _onToggle();
            }
            base.WndProc(ref m);
        }

        public void Dispose()
        {
            if (Handle != IntPtr.Zero)
            {
                Native.UnregisterHotKey(Handle, HOTKEY_ID);
                DestroyHandle();
            }
        }
    }

    public class OverlayForm : Form
    {
        public Screen TargetScreen;
        public WebView2 WebView;
        public bool IsReady = false;
        private readonly Color _keyColor = Color.FromArgb(2, 3, 4);

        public OverlayForm(Screen screen)
        {
            TargetScreen = screen;
            FormBorderStyle = FormBorderStyle.None;
            StartPosition = FormStartPosition.Manual;
            ShowInTaskbar = false;
            TopMost = true;
            BackColor = _keyColor;
            TransparencyKey = _keyColor;
            Bounds = screen.Bounds;

            WebView = new WebView2();
            WebView.Dock = DockStyle.Fill;
            WebView.DefaultBackgroundColor = Color.Transparent;
            Controls.Add(WebView);
        }

        protected override bool ShowWithoutActivation { get { return true; } }

        protected override CreateParams CreateParams
        {
            get
            {
                CreateParams cp = base.CreateParams;
                cp.ExStyle |= Native.WS_EX_LAYERED | Native.WS_EX_TRANSPARENT | Native.WS_EX_TOOLWINDOW | Native.WS_EX_TOPMOST | Native.WS_EX_NOACTIVATE;
                return cp;
            }
        }

        public void ApplyBoundsAndTopMost()
        {
            Rectangle b = TargetScreen.Bounds;
            Native.SetWindowPos(Handle, Native.HWND_TOPMOST, b.X, b.Y, b.Width, b.Height, Native.SWP_NOACTIVATE | Native.SWP_SHOWWINDOW);
        }
    }

    public class CatAppContext : ApplicationContext
    {
        private readonly JavaScriptSerializer _json = new JavaScriptSerializer();
        private readonly string _appDir = AppDomain.CurrentDomain.BaseDirectory;
        private readonly string _dataDir;
        private readonly string _settingsPath;

        private AppSettings _settings = new AppSettings();
        private CoreWebView2Environment _wvEnv;
        private readonly List<OverlayForm> _overlays = new List<OverlayForm>();
        private Form _settingsForm;
        private WebView2 _settingsWebView;
        private bool _settingsReady = false;
        private NotifyIcon _tray;
        private Icon _trayIcon;
        private System.Windows.Forms.Timer _simTimer;

        private IntPtr _mouseHook = IntPtr.Zero;
        private Native.LowLevelProc _mouseProc;
        private HotkeyWindow _hotkeyWin;

        // World-space simulation in physical pixels (unified across mixed-DPI monitors)
        private double _cursorX = 400, _cursorY = 400;
        private double _petX = 350, _petY = 420;
        private double _yaw = 0.45;
        private double _speed = 0;
        private string _state = "idle";
        private double _actionTimer = 0;
        private double _actionDuration = 0;
        private double _idleSeconds = 0;
        private readonly SystemAudioMeter _audioMeter = new SystemAudioMeter();
        private double _musicActiveSeconds = 0;
        private double _musicHoldSeconds = 0;
        private double _smoothAudioLevel = 0;
        private double _avgAudioEnergy = 0;
        private double _shortAudioAvg = 0;
        private double _beatRate = 0;
        private double _beatCooldown = 0;
        private string _detectedMood = "dance";
        private double _moodHoldTimer = 0;
        private double _lastDebugWrite = 0;
        private float _lastPeak = 0f;
        // Volume-independent mood classifier state (onset density + normalized envelope flux)
        private double _envSlow = 0;
        private double _envFast = 0;
        private double _onsetScore = 0;
        private double _fluxScore = 0;
        private double _lastOnsetTime = -1;
        private double _moodWarm = 0;
        private string _moodCandidate = "dance";
        private double _moodCandidateTime = 0;
        private double _envPhrase = 0;
        private double _envMean = 0;
        private double _envDev = 0;
        private double _musicSuppressSeconds = 0;
        private bool _isWatchingMovie = false;
        private double _movieCheckCooldown = 0;
        private double _audioSilenceRatio = 0;
        private int _lastLeftClickTick = 0;
        private double _clickPulse = 0;
        private double _elapsed = 0;
        private long _lastTickMs;
        private int _lastShakeDir = 0;
        private readonly List<long> _shakeReversals = new List<long>();
        private Screen _activeScreen = Screen.PrimaryScreen;
        private bool _isQuitting = false;
        private EventWaitHandle _showEvent;
        private RegisteredWaitHandle _showWaitReg;

        private const string BRIDGE_JS = @"
(function() {
  const listeners = { frame: [], sound: [], settings: [] };
  const pending = {};
  let reqId = 1;

  window.chrome.webview.addEventListener('message', function(ev) {
    const msg = ev.data;
    if (!msg || !msg.type) return;
    if (msg.type === 'frame') {
      const f = msg.payload;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mapped = {
        visible: f.visible,
        petOnScreen: f.petOnScreen,
        curOnScreen: f.curOnScreen,
        petX: f.petNx * w,
        petY: f.petNy * h,
        cursorX: f.curNx * w,
        cursorY: f.curNy * h,
        yaw: f.yaw,
        speed: f.speed,
        state: f.state,
        animProgress: f.animProgress,
        clickPulse: f.clickPulse,
        elapsed: f.elapsed
      };
      for (let i = 0; i < listeners.frame.length; i++) listeners.frame[i](mapped);
    } else if (msg.type === 'sound') {
      for (let i = 0; i < listeners.sound.length; i++) listeners.sound[i](msg.payload);
    } else if (msg.type === 'settings') {
      for (let i = 0; i < listeners.settings.length; i++) listeners.settings[i](msg.payload);
    } else if (msg.type === 'reply' && pending[msg.id]) {
      pending[msg.id](msg.payload);
      delete pending[msg.id];
    }
  });

  function invoke(cmd, payload) {
    return new Promise(function(resolve) {
      const id = reqId++;
      pending[id] = resolve;
      window.chrome.webview.postMessage({ cmd: cmd, id: id, payload: payload || {} });
    });
  }

  window.catAPI = {
    onFrameState: function(cb) { listeners.frame.push(cb); },
    onPlaySound: function(cb) { listeners.sound.push(cb); },
    onSettingsUpdated: function(cb) { listeners.settings.push(cb); },
    getSettings: function() { return invoke('get-settings'); },
    updateSettings: function(partial) { return invoke('update-settings', partial); },
    triggerAction: function(action) { return invoke('trigger-action', { action: action }); },
    hideSettings: function() { return invoke('hide-settings'); },
    quitApp: function() { return invoke('quit-app'); }
  };
})();
";

        public CatAppContext()
        {
            _dataDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "CatCursor3D");
            Directory.CreateDirectory(_dataDir);
            _settingsPath = Path.Combine(_dataDir, "settings.json");

            LoadSettings();
            _audioMeter.Start();
            _trayIcon = CreateCatIcon();
            SetupTray();
            InstallHooks();

            // Allow a second launch to bring the Settings window to the front instead of silently exiting
            try
            {
                _showEvent = new EventWaitHandle(false, EventResetMode.AutoReset, "Local\\CatCursor3D_ShowSettings_Event");
                _showWaitReg = ThreadPool.RegisterWaitForSingleObject(_showEvent, delegate
                {
                    if (!_isQuitting && _settingsForm != null && !_settingsForm.IsDisposed)
                    {
                        try { _settingsForm.BeginInvoke(new Action(delegate { var _ = ShowSettingsAsync(); })); } catch { }
                    }
                    else if (!_isQuitting && _overlays.Count > 0 && !_overlays[0].IsDisposed)
                    {
                        try { _overlays[0].BeginInvoke(new Action(delegate { var _ = ShowSettingsAsync(); })); } catch { }
                    }
                }, null, -1, false);
            }
            catch { }

            SystemEvents.DisplaySettingsChanged += OnDisplaySettingsChanged;

            // Create and show Settings form immediately on the STA UI thread so
            // WindowsFormsSynchronizationContext & message pump are guaranteed active before any WebView2 async call!
            CreateSettingsForm();
            _settingsForm.Shown += delegate
            {
                if (_wvEnv == null) InitAsync();
            };
            _settingsForm.Show();
        }

        private void CreateSettingsForm()
        {
            _settingsForm = new Form();
            _settingsForm.Text = "Cat Cursor 3D Desktop";
            _settingsForm.Icon = _trayIcon;
            _settingsForm.Size = new Size(880, 690);
            _settingsForm.MinimumSize = new Size(720, 560);
            _settingsForm.StartPosition = FormStartPosition.CenterScreen;
            _settingsForm.BackColor = Color.FromArgb(241, 241, 240);
            _settingsForm.FormClosing += delegate(object s, FormClosingEventArgs e)
            {
                if (!_isQuitting)
                {
                    e.Cancel = true;
                    _settingsForm.Hide();
                }
            };

            _settingsWebView = new WebView2();
            _settingsWebView.Dock = DockStyle.Fill;
            _settingsForm.Controls.Add(_settingsWebView);
        }

        private async void InitAsync()
        {
            try
            {
                string wvData = Path.Combine(_dataDir, "WebView2");
                _wvEnv = await CoreWebView2Environment.CreateAsync(null, wvData);
                await InitSettingsWebViewAsync();
                await RebuildOverlaysAsync();
                StartSimulation();
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Không khởi tạo được Microsoft Edge WebView2:\n" + ex.Message +
                    "\n\nVui lòng đảm bảo máy đã cài WebView2 Runtime (có sẵn trên Windows 10/11).",
                    "Cat Cursor 3D",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                QuitApp();
            }
        }

        private Icon CreateCatIcon()
        {
            Bitmap bmp = new Bitmap(32, 32);
            using (Graphics g = Graphics.FromImage(bmp))
            {
                g.SmoothingMode = System.Drawing.Drawing2D.SmoothingMode.AntiAlias;
                g.Clear(Color.Transparent);
                using (SolidBrush white = new SolidBrush(Color.White))
                {
                    g.FillEllipse(white, 2, 7, 28, 23);
                }
                using (SolidBrush dark = new SolidBrush(Color.FromArgb(28, 28, 34)))
                {
                    g.FillPolygon(dark, new[] { new Point(5, 14), new Point(7, 3), new Point(14, 10) });
                    g.FillPolygon(dark, new[] { new Point(27, 14), new Point(25, 3), new Point(18, 10) });
                    g.FillEllipse(dark, 4, 9, 24, 19);
                }
                using (SolidBrush yellow = new SolidBrush(Color.FromArgb(245, 197, 24)))
                {
                    g.FillEllipse(yellow, 9, 15, 5, 5);
                    g.FillEllipse(yellow, 18, 15, 5, 5);
                }
                using (SolidBrush pupil = new SolidBrush(Color.Black))
                {
                    g.FillEllipse(pupil, 11, 16, 2, 3);
                    g.FillEllipse(pupil, 20, 16, 2, 3);
                }
                using (SolidBrush pink = new SolidBrush(Color.FromArgb(244, 143, 177)))
                {
                    g.FillEllipse(pink, 14, 20, 4, 3);
                }
            }
            return Icon.FromHandle(bmp.GetHicon());
        }

        private void SetupTray()
        {
            _tray = new NotifyIcon();
            _tray.Icon = _trayIcon;
            _tray.Text = "Cat Cursor 3D Desktop — Nhấp đúp để mở Cài đặt";
            _tray.Visible = true;
            _tray.DoubleClick += delegate { var _ = ShowSettingsAsync(); };
            RebuildTrayMenu();
        }

        private void RebuildTrayMenu()
        {
            if (_tray == null) return;
            ContextMenuStrip menu = new ContextMenuStrip();
            menu.Items.Add("Mở Cài đặt (Settings)", null, delegate { var _ = ShowSettingsAsync(); });
            menu.Items.Add(_settings.paused ? "Tiếp tục (Resume)" : "Tạm dừng (Pause)  Ctrl+Shift+C", null, delegate { TogglePause(); });
            menu.Items.Add(_settings.showBones ? "Ẩn khung xương 3D" : "Hiện khung xương 3D (Show Bones)", null, delegate
            {
                _settings.showBones = !_settings.showBones;
                SaveSettings();
                BroadcastSettings();
            });
            menu.Items.Add(new ToolStripSeparator());
            ToolStripMenuItem actions = new ToolStripMenuItem("Thử tương tác nhanh");
            actions.DropDownItems.Add("Meow! (Âm lượng)", null, delegate { TriggerAction("volume"); });
            actions.DropDownItems.Add("Ngủ (Sit -> Sleep)", null, delegate { TriggerAction("sleep"); });
            actions.DropDownItems.Add("Quay chóng mặt (Spin)", null, delegate { TriggerAction("dizzy"); });
            actions.DropDownItems.Add("Vồ 2 chân (Both Paws)", null, delegate { TriggerAction("middle-click"); });
            menu.Items.Add(actions);
            menu.Items.Add(new ToolStripSeparator());
            menu.Items.Add("Thoát Cat Cursor", null, delegate { QuitApp(); });
            _tray.ContextMenuStrip = menu;
        }

        private async Task RebuildOverlaysAsync()
        {
            foreach (OverlayForm ov in _overlays)
            {
                try { ov.Close(); ov.Dispose(); } catch { }
            }
            _overlays.Clear();

            foreach (Screen scr in Screen.AllScreens)
            {
                OverlayForm ov = new OverlayForm(scr);
                ov.Show();
                ov.ApplyBoundsAndTopMost();
                Native.SetWindowDisplayAffinity(ov.Handle, _settings.excludeFromCapture ? Native.WDA_EXCLUDEFROMCAPTURE : Native.WDA_NONE);
                _overlays.Add(ov);

                await ov.WebView.EnsureCoreWebView2Async(_wvEnv);
                try { await ov.WebView.CoreWebView2.CallDevToolsProtocolMethodAsync("Network.setCacheDisabled", "{\"cacheDisabled\":true}"); } catch { }
                ov.WebView.CoreWebView2.SetVirtualHostNameToFolderMapping("app.local", _appDir, CoreWebView2HostResourceAccessKind.Allow);
                await ov.WebView.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync(BRIDGE_JS);
                ov.WebView.CoreWebView2.NavigationCompleted += delegate
                {
                    ov.IsReady = true;
                    PostToWebView(ov.WebView, "settings", _settings);
                };
                ov.WebView.Source = new Uri("https://app.local/overlay.html");
            }
        }

        private async Task InitSettingsWebViewAsync()
        {
            if (_settingsWebView == null || _settingsWebView.IsDisposed || _settingsWebView.CoreWebView2 != null) return;
            await _settingsWebView.EnsureCoreWebView2Async(_wvEnv);
            try { await _settingsWebView.CoreWebView2.CallDevToolsProtocolMethodAsync("Network.setCacheDisabled", "{\"cacheDisabled\":true}"); } catch { }
            _settingsWebView.CoreWebView2.SetVirtualHostNameToFolderMapping("app.local", _appDir, CoreWebView2HostResourceAccessKind.Allow);
            await _settingsWebView.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync(BRIDGE_JS);
            _settingsWebView.CoreWebView2.WebMessageReceived += OnSettingsMessage;
            _settingsWebView.CoreWebView2.NavigationCompleted += delegate
            {
                _settingsReady = true;
                PostToWebView(_settingsWebView, "settings", _settings);
            };
            _settingsWebView.Source = new Uri("https://app.local/settings.html");
        }

        private async Task ShowSettingsAsync()
        {
            if (_settingsForm == null || _settingsForm.IsDisposed)
            {
                CreateSettingsForm();
            }
            _settingsForm.Show();
            _settingsForm.WindowState = FormWindowState.Normal;
            _settingsForm.Activate();
            if (_wvEnv != null)
            {
                await InitSettingsWebViewAsync();
            }
        }

        private void OnSettingsMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
        {
            try
            {
                var msg = _json.Deserialize<Dictionary<string, object>>(e.WebMessageAsJson);
                if (msg == null || !msg.ContainsKey("cmd")) return;
                string cmd = Convert.ToString(msg["cmd"]);
                int id = msg.ContainsKey("id") ? Convert.ToInt32(msg["id"]) : 0;
                var payload = msg.ContainsKey("payload") ? msg["payload"] as Dictionary<string, object> : null;

                if (cmd == "get-settings")
                {
                    Reply(_settingsWebView, id, _settings);
                }
                else if (cmd == "update-settings" && payload != null)
                {
                    ApplyPartialSettings(payload);
                    SaveSettings();
                    BroadcastSettings();
                    Reply(_settingsWebView, id, _settings);
                }
                else if (cmd == "trigger-action" && payload != null && payload.ContainsKey("action"))
                {
                    TriggerAction(Convert.ToString(payload["action"]));
                    Reply(_settingsWebView, id, true);
                }
                else if (cmd == "hide-settings")
                {
                    if (_settingsForm != null) _settingsForm.Hide();
                    Reply(_settingsWebView, id, true);
                }
                else if (cmd == "quit-app")
                {
                    Reply(_settingsWebView, id, true);
                    QuitApp();
                }
            }
            catch { }
        }

        private void ApplyPartialSettings(Dictionary<string, object> p)
        {
            if (p.ContainsKey("pet")) _settings.pet = Convert.ToString(p["pet"]);
            if (p.ContainsKey("coatColor")) _settings.coatColor = Convert.ToString(p["coatColor"]);
            if (p.ContainsKey("accentColor")) _settings.accentColor = Convert.ToString(p["accentColor"]);
            if (p.ContainsKey("size")) _settings.size = Convert.ToDouble(p["size"]);
            if (p.ContainsKey("chubbiness")) _settings.chubbiness = Convert.ToDouble(p["chubbiness"]);
            if (p.ContainsKey("opacity")) _settings.opacity = Convert.ToDouble(p["opacity"]);
            if (p.ContainsKey("followDistance")) _settings.followDistance = Convert.ToDouble(p["followDistance"]);
            if (p.ContainsKey("autoFadeNearCursor")) _settings.autoFadeNearCursor = Convert.ToBoolean(p["autoFadeNearCursor"]);
            if (p.ContainsKey("stickerOutline")) _settings.stickerOutline = Convert.ToBoolean(p["stickerOutline"]);
            if (p.ContainsKey("outlineWidth")) _settings.outlineWidth = Convert.ToInt32(p["outlineWidth"]);
            if (p.ContainsKey("showShadow")) _settings.showShadow = Convert.ToBoolean(p["showShadow"]);
            if (p.ContainsKey("showBones")) _settings.showBones = Convert.ToBoolean(p["showBones"]);
            if (p.ContainsKey("pointerStyle")) _settings.pointerStyle = Convert.ToString(p["pointerStyle"]);
            if (p.ContainsKey("soundEnabled")) _settings.soundEnabled = Convert.ToBoolean(p["soundEnabled"]);
            if (p.ContainsKey("soundVolume")) _settings.soundVolume = Convert.ToDouble(p["soundVolume"]);
            if (p.ContainsKey("paused")) _settings.paused = Convert.ToBoolean(p["paused"]);
            if (p.ContainsKey("excludeFromCapture")) _settings.excludeFromCapture = Convert.ToBoolean(p["excludeFromCapture"]);
            if (p.ContainsKey("followMode")) _settings.followMode = Convert.ToString(p["followMode"]);
            if (p.ContainsKey("musicReact")) _settings.musicReact = Convert.ToBoolean(p["musicReact"]);
            if (p.ContainsKey("musicMood")) _settings.musicMood = Convert.ToString(p["musicMood"]);
            if (p.ContainsKey("movieReact")) _settings.movieReact = Convert.ToBoolean(p["movieReact"]);
            if (p.ContainsKey("mediaMode")) _settings.mediaMode = Convert.ToString(p["mediaMode"]);
        }

        private static readonly string[] MOVIE_PROCESSES = new[]
        {
            "vlc", "mpv", "mpc-hc", "mpc-hc64", "mpc-be", "mpc-be64",
            "potplayermini", "potplayermini64", "potplayer", "kmplayer",
            "gom", "kodi", "video.ui", "netflix", "disneyplus", "primevideo", "plex"
        };

        private static readonly string[] MUSIC_PROCESSES = new[]
        {
            "spotify", "applemusic", "music.ui", "foobar2000", "aimp", "winamp", "itunes", "zingmp3"
        };

        private static readonly string[] BROWSER_PROCESSES = new[]
        {
            "chrome", "msedge", "firefox", "brave", "opera", "vivaldi", "coccoc", "browser", "arc"
        };

        private static readonly string[] MOVIE_TITLE_KEYWORDS = new[]
        {
            "netflix", "fpt play", "vieon", "galaxy play", "disney+", "prime video", "hbo",
            "iqiyi", "wetv", "bilibili", "crunchyroll", "twitch", "rophim", "motchill", "ophim",
            "phim", "anime", "vietsub", "thuyết minh", "thuyet minh", "tập ", "tap ", "episode", "s01e", "s02e", "movie"
        };

        private static readonly string[] MUSIC_TITLE_KEYWORDS = new[]
        {
            "youtube music", "spotify", "soundcloud", "zing mp3", "nhaccuatui", "apple music",
            "official mv", "official music video", "lyrics", "lyric video", "lofi", "lo-fi",
            "playlist", "nonstop", "remix", "audio", "album", "ost", "live session", "karaoke"
        };

        private bool DetectWatchingMovie()
        {
            if (!_settings.movieReact) return false;
            if (_settings.mediaMode == "movie") return true;
            if (_settings.mediaMode == "music") return false;

            try
            {
                IntPtr fg = Native.GetForegroundWindow();
                if (fg == IntPtr.Zero) return false;

                uint pid;
                Native.GetWindowThreadProcessId(fg, out pid);
                string procName = "";
                if (pid != 0)
                {
                    try
                    {
                        using (Process pr = Process.GetProcessById((int)pid))
                        {
                            procName = (pr.ProcessName ?? "").ToLowerInvariant();
                        }
                    }
                    catch { }
                }

                for (int i = 0; i < MOVIE_PROCESSES.Length; i++)
                {
                    if (procName == MOVIE_PROCESSES[i]) return true;
                }
                for (int i = 0; i < MUSIC_PROCESSES.Length; i++)
                {
                    if (procName == MUSIC_PROCESSES[i]) return false;
                }

                bool isBrowser = false;
                for (int i = 0; i < BROWSER_PROCESSES.Length; i++)
                {
                    if (procName == BROWSER_PROCESSES[i]) { isBrowser = true; break; }
                }
                if (!isBrowser) return false;

                StringBuilder sb = new StringBuilder(512);
                Native.GetWindowText(fg, sb, sb.Capacity);
                string title = sb.ToString().ToLowerInvariant();

                for (int i = 0; i < MUSIC_TITLE_KEYWORDS.Length; i++)
                {
                    if (title.Contains(MUSIC_TITLE_KEYWORDS[i])) return false;
                }
                for (int i = 0; i < MOVIE_TITLE_KEYWORDS.Length; i++)
                {
                    if (title.Contains(MOVIE_TITLE_KEYWORDS[i])) return true;
                }

                Native.RECT r;
                if (Native.GetWindowRect(fg, out r))
                {
                    Screen scr = Screen.FromHandle(fg);
                    if (scr != null)
                    {
                        Rectangle b = scr.Bounds;
                        bool isFullscreen =
                            r.Left <= b.Left + 8 &&
                            r.Top <= b.Top + 8 &&
                            r.Right >= b.Right - 8 &&
                            r.Bottom >= b.Bottom - 8;
                        if (isFullscreen) return true;
                    }
                }

                // Tie-breaker for non-fullscreen YouTube: movie dialogue has frequent short silence gaps
                if (title.Contains("youtube") && _audioSilenceRatio > 0.24)
                {
                    return true;
                }
            }
            catch { }

            return false;
        }

        private void PostToWebView(WebView2 wv, string type, object payload)
        {
            if (wv == null || wv.IsDisposed || wv.CoreWebView2 == null) return;
            try
            {
                string json = _json.Serialize(new Dictionary<string, object> { { "type", type }, { "payload", payload } });
                wv.CoreWebView2.PostWebMessageAsJson(json);
            }
            catch { }
        }

        private void Reply(WebView2 wv, int id, object payload)
        {
            if (wv == null || wv.IsDisposed || wv.CoreWebView2 == null) return;
            try
            {
                string json = _json.Serialize(new Dictionary<string, object> { { "type", "reply" }, { "id", id }, { "payload", payload } });
                wv.CoreWebView2.PostWebMessageAsJson(json);
            }
            catch { }
        }

        private void BroadcastSettings()
        {
            uint affinity = _settings.excludeFromCapture ? Native.WDA_EXCLUDEFROMCAPTURE : Native.WDA_NONE;
            foreach (OverlayForm ov in _overlays)
            {
                if (!ov.IsDisposed)
                {
                    Native.SetWindowDisplayAffinity(ov.Handle, affinity);
                    if (ov.IsReady) PostToWebView(ov.WebView, "settings", _settings);
                }
            }
            if (_settingsReady && _settingsWebView != null && !_settingsWebView.IsDisposed)
            {
                PostToWebView(_settingsWebView, "settings", _settings);
            }
            RebuildTrayMenu();
        }

        private void TogglePause()
        {
            _settings.paused = !_settings.paused;
            SaveSettings();
            BroadcastSettings();
        }

        private void EmitSound(string soundName)
        {
            if (!_settings.soundEnabled || string.IsNullOrEmpty(soundName)) return;
            foreach (OverlayForm ov in _overlays)
            {
                if (ov.IsReady && ov.TargetScreen.DeviceName == _activeScreen.DeviceName)
                {
                    PostToWebView(ov.WebView, "sound", soundName);
                    return;
                }
            }
            if (_overlays.Count > 0 && _overlays[0].IsReady)
            {
                PostToWebView(_overlays[0].WebView, "sound", soundName);
            }
        }

        private void SetTimedAction(string actionState, double durationSec, string soundName)
        {
            _state = actionState;
            _actionDuration = durationSec;
            _actionTimer = durationSec;
            _idleSeconds = 0;
            if (!string.IsNullOrEmpty(soundName)) EmitSound(soundName);
        }

        private void TriggerAction(string action)
        {
            if (action == "volume") SetTimedAction("volume", 1.35, "meow");
            else if (action == "dizzy") SetTimedAction("dizzy", 2.4, "dizzy");
            else if (action == "purr") SetTimedAction("purr", 1.3, "purr");
            else if (action == "middle-click") SetTimedAction("middle-click", 0.55, "meow");
            else if (action == "special") SetTimedAction("special", 2.4, "meow");
            else if (action == "movie") SetTimedAction("movie", 8.0, "purr");
            else if (action == "sleep")
            {
                _actionTimer = 0;
                _idleSeconds = 4.3;
                _state = "sit";
            }
        }

        private void InstallHooks()
        {
            _mouseProc = MouseHookCallback;
            IntPtr hMod = Native.GetModuleHandle(Process.GetCurrentProcess().MainModule.ModuleName);
            _mouseHook = Native.SetWindowsHookEx(Native.WH_MOUSE_LL, _mouseProc, hMod, 0);
            // Use official Windows RegisterHotKey instead of WH_KEYBOARD_LL (zero keylogger false-positive risk!)
            _hotkeyWin = new HotkeyWindow(TogglePause);
        }

        private IntPtr MouseHookCallback(int nCode, IntPtr wParam, IntPtr lParam)
        {
            if (nCode >= 0 && !_settings.paused)
            {
                int msg = wParam.ToInt32();
                if (msg == Native.WM_LBUTTONDOWN || msg == Native.WM_RBUTTONDOWN || msg == Native.WM_MBUTTONDOWN || msg == Native.WM_MOUSEWHEEL)
                {
                    // Any click/scroll instantly cancels the music dance and pauses Music React for 10s of idle time
                    _musicSuppressSeconds = 10.0;
                }
                bool inSpecial = _state == "special" && _actionTimer > 0;
                if (msg == Native.WM_LBUTTONDOWN)
                {
                    _clickPulse = 1.0;
                    if (!inSpecial)
                    {
                        int nowTick = Environment.TickCount;
                        int gap = unchecked(nowTick - _lastLeftClickTick);
                        if (_lastLeftClickTick != 0 && gap > 0 && gap <= 380)
                        {
                            _lastLeftClickTick = 0;
                            SetTimedAction("special", 2.4, "meow");
                        }
                        else
                        {
                            _lastLeftClickTick = nowTick;
                            SetTimedAction("left-click", 0.38, "paw");
                        }
                    }
                }
                else if (msg == Native.WM_RBUTTONDOWN)
                {
                    _clickPulse = 1.0;
                    _lastLeftClickTick = 0;
                    if (!inSpecial) SetTimedAction("right-click", 0.38, "paw");
                }
                else if (msg == Native.WM_MBUTTONDOWN)
                {
                    _clickPulse = 1.0;
                    _lastLeftClickTick = 0;
                    if (!inSpecial) SetTimedAction("middle-click", 0.5, "meow");
                }
                else if (msg == Native.WM_MOUSEWHEEL)
                {
                    if (!inSpecial && _state != "dizzy") SetTimedAction("scroll", 0.44, null);
                }
            }
            return Native.CallNextHookEx(_mouseHook, nCode, wParam, lParam);
        }

        private static double ShortestAngleDiff(double from, double to)
        {
            double diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
            if (diff < -Math.PI) diff += Math.PI * 2;
            return diff;
        }

        private void StartSimulation()
        {
            Native.POINT pt;
            Native.GetCursorPos(out pt);
            _cursorX = pt.X;
            _cursorY = pt.Y;
            _petX = pt.X - 50;
            _petY = pt.Y + 25;
            _lastTickMs = Environment.TickCount;

            _simTimer = new System.Windows.Forms.Timer();
            _simTimer.Interval = 16; // ~60 FPS
            _simTimer.Tick += OnSimTick;
            _simTimer.Start();
        }

        private void OnSimTick(object sender, EventArgs e)
        {
            long now = Environment.TickCount;
            double dt = Math.Min(0.05, Math.Max(0.001, (now - _lastTickMs) / 1000.0));
            _lastTickMs = now;
            _elapsed += dt;

            Native.POINT pt;
            Native.GetCursorPos(out pt);
            double moveDx = pt.X - _cursorX;
            double moveDy = pt.Y - _cursorY;
            double cursorMoved = Math.Sqrt(moveDx * moveDx + moveDy * moveDy);
            _cursorX = pt.X;
            _cursorY = pt.Y;

            _activeScreen = Screen.FromPoint(new Point(pt.X, pt.Y));

            if (!_settings.paused)
            {
                if (cursorMoved > 3.0)
                {
                    _idleSeconds = 0;
                    if (_state == "sleep" || _state == "lie-down")
                    {
                        SetTimedAction("wake-up", 0.65, null);
                    }
                    else if (_state == "sit")
                    {
                        _state = "idle";
                    }
                }

                // Rapid horizontal shake detection
                if (Math.Abs(moveDx) > 15)
                {
                    int dir = moveDx > 0 ? 1 : -1;
                    if (_lastShakeDir != 0 && dir != _lastShakeDir)
                    {
                        _shakeReversals.Add(now);
                        _shakeReversals.RemoveAll(ts => now - ts > 650);
                        if (_shakeReversals.Count >= 6 && _state != "dizzy")
                        {
                            _shakeReversals.Clear();
                            SetTimedAction("dizzy", 2.4, "dizzy");
                        }
                        else if (_shakeReversals.Count == 3 && _actionTimer <= 0)
                        {
                            SetTimedAction("purr", 1.1, "purr");
                        }
                    }
                    _lastShakeDir = dir;
                }

                if (_clickPulse > 0) _clickPulse = Math.Max(0, _clickPulse - dt * 5.0);

                double baseDist = Math.Max(20.0, Math.Min(220.0, _settings.followDistance));
                double offsetDist = _settings.followMode == "attached" ? 0 : (_settings.followMode == "bottom" ? 8.0 : baseDist);
                double targetX = _cursorX;
                double targetY = _cursorY;

                if (_settings.followMode == "attached")
                {
                    targetX = _cursorX + 28.0 * _settings.size;
                    targetY = _cursorY + 28.0 * _settings.size;
                }
                else if (_settings.followMode == "bottom")
                {
                    // Taskbar Pet mode: runs along the bottom edge of the active screen — NEVER covers text!
                    Rectangle wa = _activeScreen.WorkingArea;
                    targetX = _cursorX;
                    targetY = wa.Bottom - Math.Max(28.0, 36.0 * _settings.size);
                }

                double dx = targetX - _petX;
                double dy = targetY - _petY;
                double dist = Math.Sqrt(dx * dx + dy * dy);

                bool isSleepOrTrans = _state == "sleep" || _state == "lie-down" || _state == "wake-up" || _state == "dizzy";
                if (dist > 6 && !isSleepOrTrans)
                {
                    double targetYaw = _settings.followMode == "bottom"
                        ? (Math.Abs(dx) > 10 ? (dx >= 0 ? 0.0 : Math.PI) : -Math.PI / 2.0)
                        : Math.Atan2(-dy, dx);
                    _yaw += ShortestAngleDiff(_yaw, targetYaw) * Math.Min(1.0, dt * 11.0);
                }

                double speed = 0;
                if (_settings.followMode == "attached")
                {
                    _petX += dx * Math.Min(1.0, dt * 22.0);
                    _petY += dy * Math.Min(1.0, dt * 22.0);
                    speed = dist * 8.0;
                }
                else if (dist > offsetDist && !isSleepOrTrans)
                {
                    double moveFactor = dist > 220 ? 10.5 : 6.4;
                    double step = (dist - offsetDist) * Math.Min(1.0, dt * moveFactor);
                    _petX += (dx / dist) * step;
                    _petY += (dy / dist) * step;
                    speed = step / dt;
                }
                _speed = speed;
                _musicSuppressSeconds = Math.Max(0, _musicSuppressSeconds - dt);

                // Continuously monitor live speaker audio so pet reacts immediately when mouse stops!
                if (_settings.musicReact || _settings.movieReact)
                {
                    float peak = _audioMeter.GetPeakLevel();
                    _lastPeak = peak;
                    double isQuietSample = peak <= 0.012f ? 1.0 : 0.0;
                    _audioSilenceRatio += (isQuietSample - _audioSilenceRatio) * Math.Min(1.0, dt / 3.5);
                    if (peak > 0.008f)
                    {
                        _musicActiveSeconds = Math.Min(3.0, _musicActiveSeconds + dt);
                        if (_musicActiveSeconds > 0.22)
                        {
                            _musicHoldSeconds = 2.0;
                        }
                    }
                    else
                    {
                        _musicActiveSeconds = Math.Max(0, _musicActiveSeconds - dt * 1.5);
                        _musicHoldSeconds = Math.Max(0, _musicHoldSeconds - dt);
                    }
                    _movieCheckCooldown -= dt;
                    if (_movieCheckCooldown <= 0)
                    {
                        _movieCheckCooldown = 0.45;
                        _isWatchingMovie = DetectWatchingMovie();
                    }
                    double targetAudio = Math.Min(1.0, Math.Pow(peak, 0.55) * 1.35);
                    _smoothAudioLevel += (targetAudio - _smoothAudioLevel) * Math.Min(1.0, dt * 14.0);
                    // ---- VOLUME-INDEPENDENT MOOD CLASSIFIER (calibrated on real recordings) ----
                    // Measured: brickwall-limited EDM/rock keeps a flat "wall of sound" (phrase dynamics ~0.01-0.03),
                    // ballads breathe with vocals/sparse instruments (~0.12-0.21). Loudness itself is ignored.
                    _moodWarm += dt;
                    _envPhrase += (peak - _envPhrase) * Math.Min(1.0, dt / 0.4);
                    _envMean += (peak - _envMean) * Math.Min(1.0, dt / 3.0);
                    _envDev += (Math.Abs(_envPhrase - _envMean) - _envDev) * Math.Min(1.0, dt / 3.0);
                    double phraseDynamics = _envDev / Math.Max(0.02, _envMean);
                    _avgAudioEnergy = phraseDynamics; // diagnostics

                    if (_settings.musicMood == "sad") _detectedMood = "dance-sad";
                    else if (_settings.musicMood == "rock") _detectedMood = "dance-rock";
                    else if (_settings.musicMood == "happy") _detectedMood = "dance";
                    else if (peak > 0.008f)
                    {
                        string nextMood = "dance";
                        if (phraseDynamics < 0.04) nextMood = "dance-rock";
                        else if (phraseDynamics > 0.10) nextMood = "dance-sad";

                        // Hysteresis: new mood must persist 3s so intros/drops/breakdowns don't flip it
                        if (nextMood == _moodCandidate) _moodCandidateTime += dt;
                        else { _moodCandidate = nextMood; _moodCandidateTime = 0; }
                        if (_moodWarm >= 4.0 && _moodCandidate != _detectedMood && _moodCandidateTime >= 3.0)
                        {
                            _detectedMood = _moodCandidate;
                        }
                    }
                }
                else
                {
                    _musicHoldSeconds = 0;
                    _musicActiveSeconds = 0;
                    _isWatchingMovie = false;
                }

                if (_actionTimer > 0)
                {
                    _actionTimer = Math.Max(0, _actionTimer - dt);
                    if (_actionTimer == 0) _state = "idle";
                }
                else
                {
                    if (speed > 320)
                    {
                        _state = "run";
                        _idleSeconds = 0;
                    }
                    else if (speed > 32)
                    {
                        _state = "walk";
                        _idleSeconds = 0;
                    }
                    else
                    {
                        _idleSeconds += dt;
                        if (_musicHoldSeconds > 0 && _musicSuppressSeconds <= 0 && _idleSeconds > 0.40)
                        {
                            if (_settings.movieReact && _isWatchingMovie)
                            {
                                _state = "movie";
                            }
                            else if (_settings.musicReact && _settings.mediaMode != "movie")
                            {
                                _state = _detectedMood;
                            }
                            else if (_idleSeconds > 9.5) _state = "sleep";
                            else if (_idleSeconds > 7.4) _state = "lie-down";
                            else if (_idleSeconds > 4.2) _state = "sit";
                            else _state = "idle";
                        }
                        else if (_idleSeconds > 9.5) _state = "sleep";
                        else if (_idleSeconds > 7.4) _state = "lie-down";
                        else if (_idleSeconds > 4.2) _state = "sit";
                        else _state = "idle";
                    }
                }
            }

            bool isDanceState = _state == "dance" || _state == "dance-sad" || _state == "dance-rock";
            double animProgress = isDanceState
                ? Math.Max(0.25, Math.Min(1.0, _smoothAudioLevel))
                : (_actionDuration > 0 ? 1.0 - (_actionTimer / _actionDuration) : 0.0);

            foreach (OverlayForm ov in _overlays)
            {
                if (!ov.IsReady || ov.IsDisposed) continue;
                Rectangle b = ov.TargetScreen.Bounds;
                double localPetX = _petX - b.X;
                double localPetY = _petY - b.Y;
                double localCurX = _cursorX - b.X;
                double localCurY = _cursorY - b.Y;

                bool petOn = localPetX >= -220 && localPetX <= b.Width + 220 && localPetY >= -220 && localPetY <= b.Height + 220;
                bool curOn = localCurX >= -50 && localCurX <= b.Width + 50 && localCurY >= -50 && localCurY <= b.Height + 50;

                var frame = new Dictionary<string, object>
                {
                    { "visible", !_settings.paused && (petOn || curOn) },
                    { "petOnScreen", petOn },
                    { "curOnScreen", curOn },
                    { "petNx", localPetX / (double)b.Width },
                    { "petNy", localPetY / (double)b.Height },
                    { "curNx", localCurX / (double)b.Width },
                    { "curNy", localCurY / (double)b.Height },
                    { "yaw", _yaw },
                    { "speed", _speed },
                    { "state", _state },
                    { "animProgress", animProgress },
                    { "clickPulse", _clickPulse },
                    { "elapsed", _elapsed }
                };
                PostToWebView(ov.WebView, "frame", frame);
            }
        }

        private void OnDisplaySettingsChanged(object sender, EventArgs e)
        {
            var _ = RebuildOverlaysAsync();
        }

        private void LoadSettings()
        {
            try
            {
                if (File.Exists(_settingsPath))
                {
                    string raw = File.ReadAllText(_settingsPath);
                    var loaded = _json.Deserialize<AppSettings>(raw);
                    if (loaded != null) _settings = loaded;
                }
            }
            catch { }
        }

        private void SaveSettings()
        {
            try { File.WriteAllText(_settingsPath, _json.Serialize(_settings)); }
            catch { }
        }

        private void QuitApp()
        {
            _isQuitting = true;
            try { if (_showWaitReg != null) _showWaitReg.Unregister(null); } catch { }
            try { if (_showEvent != null) _showEvent.Dispose(); } catch { }
            SystemEvents.DisplaySettingsChanged -= OnDisplaySettingsChanged;
            if (_simTimer != null) _simTimer.Stop();
            try { _audioMeter.Dispose(); } catch { }
            if (_mouseHook != IntPtr.Zero) Native.UnhookWindowsHookEx(_mouseHook);
            if (_hotkeyWin != null) { _hotkeyWin.Dispose(); _hotkeyWin = null; }
            if (_tray != null) { _tray.Visible = false; _tray.Dispose(); }
            foreach (OverlayForm ov in _overlays) { try { ov.Close(); } catch { } }
            if (_settingsForm != null && !_settingsForm.IsDisposed) _settingsForm.Close();
            ExitThread();
        }
    }

    internal static class Program
    {
        private static Mutex _mutex;

        [STAThread]
        private static void Main()
        {
            Application.ThreadException += delegate(object s, ThreadExceptionEventArgs e)
            {
                LogAndShowError("Lỗi chạy Cat Cursor 3D", e.Exception);
            };
            AppDomain.CurrentDomain.UnhandledException += delegate(object s, UnhandledExceptionEventArgs e)
            {
                LogAndShowError("Lỗi hệ thống Cat Cursor 3D", e.ExceptionObject as Exception);
            };

            try
            {
                bool createdNew;
                _mutex = new Mutex(true, "Local\\CatCursor3D_SingleInstance_Mutex", out createdNew);
                if (!createdNew)
                {
                    // Signal already-running instance to show its Settings window!
                    try
                    {
                        using (EventWaitHandle ev = EventWaitHandle.OpenExisting("Local\\CatCursor3D_ShowSettings_Event"))
                        {
                            ev.Set();
                        }
                    }
                    catch { }
                    return;
                }

                // Enable Per-Monitor DPI Awareness V2 for pixel-accurate multi-monitor mixed-DPI support
                try { Native.SetProcessDpiAwarenessContext(new IntPtr(-4)); } catch { }

                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                Application.Run(new CatAppContext());
            }
            catch (Exception ex)
            {
                LogAndShowError("Không thể mở Cat Cursor 3D", ex);
            }
        }

        private static void LogAndShowError(string title, Exception ex)
        {
            string msg = ex != null ? ex.ToString() : "Unknown error";
            try
            {
                string dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "CatCursor3D");
                Directory.CreateDirectory(dir);
                File.WriteAllText(Path.Combine(dir, "error.log"), DateTime.Now.ToString("s") + "\r\n" + msg);
            }
            catch { }
            MessageBox.Show(
                (ex != null ? ex.Message : "Lỗi không xác định") + "\n\nChi tiết đã lưu tại %LocalAppData%\\CatCursor3D\\error.log",
                title,
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
    }
}
