import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex justify-center" style={{ paddingTop: "100px" }}>
      {children}
    </div>
  );
};

export default AuthLayout;
