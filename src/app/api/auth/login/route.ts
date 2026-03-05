import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;
    
    // 验证
    if (!email || !password) {
      return NextResponse.json({
        success: false,
        message: '请填写所有字段'
      }, { status: 400 });
    }
    
    // 从"数据库"查找用户
    const users = (global as any).users || [];
    const user = users.find((u: any) => u.email === email && u.password === password);
    
    if (!user) {
      return NextResponse.json({
        success: false,
        message: '邮箱或密码错误'
      }, { status: 401 });
    }
    
    return NextResponse.json({
      success: true,
      message: '登录成功',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: '服务器错误'
    }, { status: 500 });
  }
}
