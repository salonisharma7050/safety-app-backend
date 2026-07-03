const sql = require("../server/db");

// ADD CONTACT
exports.addContact = async (req, res) => {
  const { name, phone } = req.body;

  try {
    await sql.query`
      INSERT INTO contacts (name, phone)
      VALUES (${name}, ${phone})
    `;
    res.send("Contact Added");
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// GET CONTACTS
exports.getContacts = async (req, res) => {
  try {
    const result = await sql.query`SELECT * FROM contacts`;
    res.send(result.recordset);
  } catch (err) {
    res.status(500).send(err.message);
  }
};