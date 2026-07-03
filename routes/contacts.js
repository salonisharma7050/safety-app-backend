const express = require("express");
const router = express.Router();
const { addContact, getContacts } = require("../controllers/contactsController");

router.post("/add", addContact);
router.get("/", getContacts);

module.exports = router;