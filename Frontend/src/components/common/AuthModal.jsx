import Login from "../../pages/Auth/Login";
import Register from "../../pages/Auth/Register";

const AuthModal = ({
  type,
  authData,
  onClose,
  onSwitchToLogin,
  onLoginSuccess,
}) => {
  return (
    <div className="auth-overlay">
      <div className="auth-modal">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        {type === "signup" && (
          <Register
            onSignupSuccess={(data) => {
              // 🔥 switch popup from Signup → Login with autofill
              onSwitchToLogin(data);
            }}
          />
        )}

        {type === "login" && (
          <Login
            authData={authData}
            onSuccess={(user) => {
              // 🔥 login completed → close popup & update navbar
              onLoginSuccess(user);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default AuthModal;
