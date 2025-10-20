import { redirect } from "react-router";

async function authMiddleware ( {context}  , next) {
   console.log("authMiddleware context ---> ", context);
  const isAdminUser = false;
  if (!isAdminUser) {
    throw redirect("/login");
  }


};
export default authMiddleware;