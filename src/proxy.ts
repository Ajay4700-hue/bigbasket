import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl; // pathname

  const publicRoutes = [
    "/login",
    "/register",
    "/api/auth",
  ];

  if (publicRoutes.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  //if not authenticated
  //get token
  const token = await getToken({ req, secret: process.env.AUTH_SECRET });
  console.log(token);

  //redirect to login if not have token
  if (!token) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl",req.url)
return NextResponse.redirect(loginUrl)
}
return NextResponse.next()
}

export const config ={
    matcher:  '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
}

//---------req-----middleware------server

// login register api auth  -------- public routes
