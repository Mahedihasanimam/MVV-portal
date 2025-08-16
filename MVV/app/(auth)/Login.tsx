import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        {/* Status Bar */}
        <View style={styles.statusBar}>
          <Text style={styles.timeText}>9:41</Text>
          <View style={styles.dynamicIsland} />
          <View style={styles.statusBarIcons}>
            <View style={styles.signalIcon} />
            <View style={styles.batteryIcon}>
              <View style={styles.batteryFill} />
            </View>
          </View>
        </View>
        {/* --- */}
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome to</Text>
          <View style={styles.logoSection}>
            <Image
              style={styles.logo}
              source={{ uri: "https://placehold.co/83x47" }}
            />
            <Text style={styles.portalText}>MVV portal</Text>
          </View>
        </View>

        <View style={styles.loginSection}>
          <View style={styles.loginHeader}>
            <Text style={styles.loginTitle}>Login to your account</Text>
            <Text style={styles.loginSubtitle}>
              Please enter your email & password to continue.
            </Text>
          </View>

          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email address"
                placeholderTextColor="#6B7374"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.passwordInputContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor="#6B7374"
                  secureTextEntry={true}
                />
                {/* Password icon placeholder */}
                <View style={styles.passwordIcon} />
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.signInButton}>
            <Text style={styles.signInButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomButtons}>
          <Text style={styles.websiteText}>Go to our Website</Text>
          <TouchableOpacity style={styles.instantQuoteButton}>
            <Text style={styles.instantQuoteText}>Instant Quote</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomBar} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    overflow: "hidden",
    borderRadius: 40,
  },
  topSection: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
  },
  statusBar: {
    height: 59,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 16,
  },
  timeText: {
    fontSize: 16,
    fontFamily: "SF Pro Text",
    fontWeight: "600",
    color: "#000909",
    lineHeight: 21,
    position: "relative",
    top: 10,
  },
  dynamicIsland: {
    width: 125,
    height: 37,
    backgroundColor: "black",
    borderRadius: 100,
  },
  statusBarIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingBottom: 4,
  },
  signalIcon: {
    width: 18,
    height: 12,
    backgroundColor: "#000909",
  },
  batteryIcon: {
    width: 27.4,
    height: 13,
    position: "relative",
    opacity: 0.35,
    borderWidth: 1,
    borderColor: "#000909",
    borderRadius: 4,
  },
  batteryFill: {
    width: 21,
    height: 9,
    position: "absolute",
    top: 2,
    left: 2,
    backgroundColor: "#000909",
    borderRadius: 2,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
    marginTop: 135,
    gap: 56,
  },
  welcomeSection: {
    alignItems: "center",
    gap: 24,
  },
  welcomeText: {
    fontSize: 34,
    fontFamily: "IBM Plex Sans",
    fontWeight: "500",
    color: "#001D01",
    textAlign: "center",
  },
  logoSection: {
    alignItems: "center",
    gap: 16,
  },
  logo: {
    width: 83,
    height: 47,
  },
  portalText: {
    fontSize: 24,
    fontFamily: "IBM Plex Sans",
    fontWeight: "500",
    color: "#000E0F",
    textAlign: "center",
  },
  loginSection: {
    gap: 24,
  },
  loginHeader: {
    gap: 8,
  },
  loginTitle: {
    fontSize: 24,
    fontFamily: "IBM Plex Sans",
    fontWeight: "500",
    color: "#000E0F",
  },
  loginSubtitle: {
    fontSize: 16,
    fontFamily: "IBM Plex Sans",
    fontWeight: "400",
    color: "#2B3738",
  },
  formSection: {
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 12,
    fontFamily: "IBM Plex Sans",
    fontWeight: "500",
    color: "#2B3738",
  },
  input: {
    height: 48,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: "rgba(0, 14, 15, 0.10)",
  },
  passwordInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: "rgba(0, 14, 15, 0.10)",
  },
  passwordInput: {
    flex: 1,
  },
  passwordIcon: {
    width: 20,
    height: 20,
    backgroundColor: "#6B7374",
    // This is a placeholder for the icon. In a real app, you'd use an icon library like FontAwesome or MaterialCommunityIcons.
  },
  signInButton: {
    height: 48,
    minHeight: 48,
    backgroundColor: "#001D01",
    borderRadius: 3,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  signInButtonText: {
    color: "white",
    fontSize: 16,
    fontFamily: "IBM Plex Sans",
    fontWeight: "500",
  },
  bottomButtons: {
    alignItems: "center",
    gap: 16,
    marginTop: 56,
  },
  websiteText: {
    fontSize: 18,
    fontFamily: "IBM Plex Sans",
    fontWeight: "500",
    color: "black",
    textAlign: "center",
  },
  instantQuoteButton: {
    height: 48,
    minHeight: 48,
    backgroundColor: "rgba(23, 43, 77, 0.06)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  instantQuoteText: {
    color: "#001D01",
    fontSize: 16,
    fontFamily: "IBM Plex Sans",
    fontWeight: "500",
  },
  bottomBar: {
    position: "absolute",
    bottom: 21,
    left: "50%",
    transform: [{ translateX: -67 }], // (134/2)
    width: 134,
    height: 5,
    backgroundColor: "black",
    borderRadius: 100,
  },
});
