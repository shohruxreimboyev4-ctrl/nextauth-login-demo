"use client";

import { Button } from "@/Components/ui/button";
import { signIn } from "next-auth/react";

const Login = () => {
  const loginWithGitHub = () => {
    return signIn("github", {
      callbackUrl: "/",
      redirect: true,
    });
  };
  return (
    <div>
      Login:
      <div>
        <p>Login with GitHub</p>
        <Button onClick={loginWithGitHub} className="p-5 cursor-pointer">Login</Button>
      </div>
    </div>
  );
};

export default Login;
