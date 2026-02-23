/*
controller for user related operations
contains functions for login, register, get user details, update user details, delete user
*/
export const login = (req, res) => {
    console.log("Login function called");
    res.send("Login");
}