plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
android {
    namespace = "id.kiyy.storyverse"
    compileSdk = 35
    defaultConfig {
        applicationId = "id.kiyy.storyverse"
        minSdk = 23
        targetSdk = 35
        versionCode = 2
        versionName = "1.1.0"
    }
}
