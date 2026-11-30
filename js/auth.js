function login(username, password) {
  let role;

  if (username === "admin" && password === "admin123") {
    role = "admin";
  } else if (username === "staff" && password === "staff123") {
    role = "staff";
  } else {
    return null;
  }

  const session = { username: username, role: role };
  try {
    sessionStorage.setItem("session", JSON.stringify(session));
  } catch {
    
  }
  return session;
}

 

function getSession() {
  let savedSession;
  try {
    savedSession = sessionStorage.getItem("session");
  } catch {
    return null;
  }

  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && (session.role === "admin" || session.role === "staff")) {
      return session;
    }
  } catch {
    
  }

  return null;
}


function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
  } else if (session.role !== role) {
    if (session.role === "admin") {
      window.location.href = "admin-dashboard.html";
    } else if (session.role === "staff") {
      window.location.href = "staff-dashboard.html";
    }
  }
}

function logout() {
  try {
    sessionStorage.removeItem("session");
  } catch {
    
  }
  window.location.href = "index.html";
}