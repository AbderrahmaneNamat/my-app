import React from "react";
interface Props {
  children: React.ReactNode;
}
const layout = ({ children }: Props) => {
  return (
    <div className=" flex justify-center items-center  h-svh">
      <div className="w-full max-w-sm md:max-w-3xl">{children}</div>
    </div>
  );
};

export default layout;
