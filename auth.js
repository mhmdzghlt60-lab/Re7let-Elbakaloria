// رحلة البكالوريا - Authentication

const SUPABASE_URL = "https://sxobyelisylsceumwixx.supabase.co";

const SUPABASE_KEY = "sb_publishable_ttwD0GjvjlIGFfFmlNIYMA_ABv4EEhu";

// إنشاء اتصال Supabase
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// تسجيل حساب جديد
async function signUp(name, email, password) {
  if (!name || !email || !password) {
    alert("من فضلك املأ جميع البيانات");
    return;
  }

  const { data, error } = await supabaseClient.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        full_name: name
      }
    }
  });

  if (error) {
    alert("تعذر إنشاء الحساب: " + error.message);
    return;
  }

  if (data.session) {
    alert("تم إنشاء الحساب بنجاح!");
    window.location.reload();
  } else {
    alert("تم إنشاء الحساب. راجع بريدك الإلكتروني لتأكيده.");
  }
}

// تسجيل الدخول
async function signIn(email, password) {
  const { data, error } =
    await supabaseClient.auth.signInWithPassword({
      email: email,
      password: password
    });

  if (error) {
    alert("بيانات الدخول غير صحيحة: " + error.message);
    return;
  }

  alert("أهلاً بك في رحلة البكالوريا!");
  window.location.reload();
}

// تسجيل الخروج
async function signOut() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    alert("حدث خطأ أثناء تسجيل الخروج");
    return;
  }

  window.location.reload();
}

// التحقق من المستخدم الحالي
async function getCurrentUser() {
  const { data, error } = await supabaseClient.auth.getUser();

  if (error) {
    console.error(error.message);
    return null;
  }

  return data.user;
}

// جلب ملف الطالب
async function getStudentProfile() {
  const user = await getCurrentUser();

  if (!user) return null;

  const { data, error } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("Profile error:", error.message);
    return null;
  }

  return data;
}

// مراقبة حالة تسجيل الدخول
supabaseClient.auth.onAuthStateChange((event, session) => {
  console.log("Auth event:", event);

  window.dispatchEvent(
    new CustomEvent("authChanged", {
      detail: {
        user: session?.user || null
      }
    })
  );
});

console.log("رحلة البكالوريا متصلة بـ Supabase");
