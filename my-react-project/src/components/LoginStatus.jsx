function LoginStatus() {
    let isLoggedIn = false;

    return(
        <div>
            {isLoggedIn ? "Welcome back!" : "Please log in." }
        </div>
    );
}

export default LoginStatus;