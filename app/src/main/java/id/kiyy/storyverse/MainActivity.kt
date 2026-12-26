package id.kiyy.storyverse

import android.app.Activity
import android.os.Bundle
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat
import android.widget.Toast
import android.graphics.Color
import android.view.View

class MainActivity : Activity() {
    private var pendingAuthCode: String? = null

    private fun extractAuthCode(intent: Intent?): String? {
        val uri = intent?.data ?: return null
        if (uri.scheme != "storyverse" ||
            uri.host != "auth" ||
            uri.path != "/callback"
        ) return null

        return uri.getQueryParameter("code")
            ?.takeIf { it.isNotBlank() }
    }

    internal fun consumePendingAuthCode(): String? {
        val code = pendingAuthCode
        pendingAuthCode = null
        return code
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        pendingAuthCode = extractAuthCode(intent)
    }

    @Suppress("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        pendingAuthCode = extractAuthCode(intent)
        window.statusBarColor = Color.rgb(9, 10, 17)
        window.navigationBarColor = Color.rgb(9, 10, 17)
        window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        val web = WebView(this)
        web.setBackgroundColor(Color.rgb(9, 10, 17))
        web.settings.javaScriptEnabled = true
        web.settings.mediaPlaybackRequiresUserGesture = false
        web.settings.domStorageEnabled = true
        web.settings.allowFileAccess = true
        web.settings.allowContentAccess = false
        web.settings.loadsImagesAutomatically = true
        web.settings.javaScriptCanOpenWindowsAutomatically = false
        web.settings.setSupportMultipleWindows(false)
        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler(
                "/assets/",
                WebViewAssetLoader.AssetsPathHandler(this)
            )
            .build()

        web.webViewClient = object : WebViewClientCompat() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldInterceptRequest(
                view: WebView,
                url: String
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(Uri.parse(url))
            }
        }
        web.webChromeClient = WebChromeClient()
        web.addJavascriptInterface(AndroidBridge(this), "Android")
        setContentView(web)
        // Tetap gunakan UI lama sampai preview V9 lolos pengujian.
        val useV9Preview = true

        if (useV9Preview) {
            web.loadUrl("https://appassets.androidplatform.net/assets/v9/index.html")
        } else {
            web.loadUrl("file:///android_asset/index.html")
        }
    }

    class AndroidBridge(private val activity: Activity) {
        @JavascriptInterface
        fun consumeAuthCode(): String {
            return (activity as? MainActivity)
                ?.consumePendingAuthCode()
                .orEmpty()
        }

        @JavascriptInterface
        fun copyText(value: String) {
            val clipboard = activity.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
            clipboard.setPrimaryClip(ClipData.newPlainText("Storyverse", value))
            activity.runOnUiThread { Toast.makeText(activity, "Teks berhasil disalin", Toast.LENGTH_SHORT).show() }
        }

        @JavascriptInterface
        fun shareText(value: String) {
            activity.runOnUiThread {
                val intent = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_TEXT, value)
                    putExtra(Intent.EXTRA_SUBJECT, "Cerita dari STORYVERSE AI")
                }
                activity.startActivity(Intent.createChooser(intent, "Bagikan cerita"))
            }
        }

        @JavascriptInterface
        fun openUrl(value: String) {
            activity.runOnUiThread {
                try {
                    activity.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(value)))
                } catch (_: Exception) {
                    Toast.makeText(activity, "Tidak dapat membuka tautan", Toast.LENGTH_SHORT).show()
                }
            }
        }

        @JavascriptInterface
        fun showToast(value: String) {
            activity.runOnUiThread { Toast.makeText(activity, value, Toast.LENGTH_SHORT).show() }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        val root = findViewById<View>(android.R.id.content) as? android.view.ViewGroup
        val child = root?.getChildAt(0)
        if (child is WebView && child.canGoBack()) child.goBack() else super.onBackPressed()
    }
}
