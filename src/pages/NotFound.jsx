import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="space-y-6 md:space-y-12 mb-20 flex flex-col items-center justify-center min-h-screen">
      <div className="text-center">
        <h1>404 - Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/">Return to Home</Link>
      </div>
    </div>
  );
};

export default NotFound;
