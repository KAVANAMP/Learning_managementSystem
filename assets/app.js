/* assets/app.js
   Shared client-side "database" and session helpers using localStorage.
   Pages must include this file and then call helpers below.
*/

const LS_USERS = "lms.users.v1";
const LS_COURSES = "lms.courses.v1";
const LS_ENROLL = "lms.enroll.v1";
const LS_SESSION = "lms.session.v1";

/* --- Basic storage helpers --- */
function _load(key){ try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : []; } catch(e){ return []; } }
function _save(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

/* --- Data access --- */
function loadUsers(){ return _load(LS_USERS); }
function saveUsers(u){ _save(LS_USERS, u); }
function loadCourses(){ return _load(LS_COURSES); }
function saveCourses(c){ _save(LS_COURSES, c); }
function loadEnrollments(){ return _load(LS_ENROLL); }
function saveEnrollments(e){ _save(LS_ENROLL, e); }

function getUserByEmail(email){
  const users = loadUsers();
  return users.find(u => (u.email || "").toLowerCase() === (email||"").toLowerCase()) || null;
}

/* --- Session --- */
function createSession(user){
  localStorage.setItem(LS_SESSION, JSON.stringify({ email: user.email, id: user.id, role: user.role }));
}
function clearSession(){ localStorage.removeItem(LS_SESSION); }
function getSession(){
  try { const s = localStorage.getItem(LS_SESSION); return s ? JSON.parse(s) : null; } catch(e){ return null; }
}

/* --- Initial seed data (run on install) --- */
function seedDataOnce(){
  const users = loadUsers();
  const courses = loadCourses();
  if (!users || users.length === 0) {
    const u = [
      { id: Date.now()+1, name:"Demo Teacher", email:"teacher@demo.com", password:"123456", role:"teacher", bio:"Instructor account" },
      { id: Date.now()+2, name:"Demo Student", email:"student@demo.com", password:"123456", role:"student", bio:"Student account" }
    ];
    saveUsers(u);
  }
  if (!courses || courses.length === 0) {
    const c = [
      { id: 1, title:"Web Development Basics", description:"HTML, CSS & JavaScript fundamentals.", createdBy:"teacher@demo.com" },
      { id: 2, title:"Database Fundamentals", description:"Relational databases, SQL queries and design.", createdBy:"teacher@demo.com" },
      { id: 3, title:"Programming with Java", description:"Core Java syntax, OOP and mini projects.", createdBy:"teacher@demo.com" }
    ];
    saveCourses(c);
  }
  if (!loadEnrollments()) saveEnrollments([]);
}

/* --- Enrollment helpers --- */
function enrollUser(userEmail, courseId){
  const enrollments = loadEnrollments();
  const exists = enrollments.find(e => e.userEmail === userEmail && e.courseId === courseId);
  if (!exists) {
    enrollments.push({ userEmail, courseId, progress: 0 });
    saveEnrollments(enrollments);
    return true;
  }
  return false;
}
function incrementProgress(userEmail, courseId, delta = 20){
  const enrollments = loadEnrollments();
  const rec = enrollments.find(e => e.userEmail === userEmail && e.courseId === courseId);
  if (rec) {
    rec.progress = Math.min(100, (Number(rec.progress) || 0) + delta);
    saveEnrollments(enrollments);
    return rec.progress;
  }
  return null;
}
function getEnrollment(userEmail, courseId){
  const enrollments = loadEnrollments();
  return enrollments.find(e => e.userEmail === userEmail && e.courseId === courseId) || null;
}
function getEnrollCount(courseId){
  return loadEnrollments().filter(e => e.courseId === courseId).length;
}

/* --- Utility: ensure logged in --- */
function requireAuth(redirectTo='login.html'){
  const s = getSession();
  if (!s) {
    window.location.href = redirectTo;
    return null;
  }
  const user = getUserByEmail(s.email);
  if (!user) { clearSession(); window.location.href = redirectTo; return null; }
  return user;
}

/* --- Basic sanitize for innerHTML insertion (small) --- */
function escHtml(str){
  if(str == null) return "";
  return String(str).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; });
}

/* initialize seed */
seedDataOnce();
// ---------------- QUIZ DATABASE ----------------
const quizDB = {
  1: [  // Course ID = 1
    {
      q: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "High Transfer Machine Language", "Hyperlink Text Mode List", "None"],
      answer: 0
    },
    {
      q: "Which tag is used for images?",
      options: ["<img>", "<photo>", "<pic>", "<image>"],
      answer: 0
    }
  ],

  2: [  // Course ID = 2
    {
      q: "What is Python?",
      options: ["A scripting language", "A snake", "A database", "A markup tool"],
      answer: 0
    },
    {
      q: "Which symbol is used for comments in Python?",
      options: ["//", "/* */", "#", "<!-- -->"],
      answer: 2
    }
  ]
};

// Get quiz for a course
function loadQuiz(courseId) {
  return quizDB[courseId] || [];
}

