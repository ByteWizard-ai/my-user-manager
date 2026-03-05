import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = body;
    
    // 验证
    if (!name || !email || !password) {
      return NextResponse.json({
        success: false,
        message: '请填写所有字段'
      }, { status: 400 });
    }
    
    if (password.length < 6) {
      return NextResponse.json({
        success: false,
        message: '密码至少6位'
      }, { status: 400 });
    }
    
    // 模拟数据库（实际应该连接真实数据库）
    // 这里使用内存存储，生产环境应该使用真实数据库
    const users = (global as any).users || [];
    
    // 检查邮箱是否已存在
    if (users.find((u: any) => u.email === email)) {
      return NextResponse.json({
        success: false,
        message: '邮箱已被注册'
      }, { status: 400 });
    }
    
    // 创建新用户
    const newUser = {
      id: Date.now().toString(),
      email,
      name,
      password,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    (global as any).users = users;
    
    return NextResponse.json({
      success: true,
      message: '注册成功',
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        createdAt: newUser.createdAt
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: '服务器错误'
    }, { status: 500 });
  }
}
