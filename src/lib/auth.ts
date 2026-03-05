import { User, AuthResponse } from '@/types';

const USERS_KEY = 'users';
const SESSION_KEY = 'session';

// 获取所有用户
export function getUsers(): User[] {
  if (typeof window === 'undefined') return [];
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

// 保存用户列表
export function saveUsers(users: User[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// 获取当前会话
export function getSession(): User | null {
  if (typeof window === 'undefined') return null;
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
}

// 保存会话
export function setSession(user: User): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

// 清除会话
export function clearSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_KEY);
}

// 注册用户
export function registerUser(email: string, name: string, password: string): AuthResponse {
  const users = getUsers();
  
  // 检查邮箱是否已存在
  if (users.find(u => u.email === email)) {
    return { success: false, message: '邮箱已被注册' };
  }
  
  const newUser: User = {
    id: Date.now().toString(),
    email,
    name,
    password,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  saveUsers(users);
  
  return { success: true, message: '注册成功', user: newUser };
}

// 登录用户
export function loginUser(email: string, password: string): AuthResponse {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return { success: false, message: '邮箱或密码错误' };
  }
  
  setSession(user);
  return { success: true, message: '登录成功', user };
}

// 注销用户
export function logoutUser(): void {
  clearSession();
}
