import admin from "firebase-admin";

export const registerAdmin = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    try {
      //check user if already exists
      await admin.auth().getUserByEmail(email);
      return res
        .status(400)
        .json({ error: "User already exists with this email" });
    } catch (error) {
      if (error.code !== "auth/user-not-found") {
        throw error;
      }
    }

    //create user
    const user = await admin.auth().createUser({
      email: email,
      password: password,
      name: name,
    });

    res.status(201).json({
      status: "success",
      data: {
        user: {
          id: user.uid,
          name: user.name,
          email: user.email,
          password: user.password,
        },
      },
    });
  } catch (error) {
    console.error("Registration Error: ", error);
    res.status(500).json({ error: error.messsage });
  }
};
