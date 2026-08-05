const express = require('express');
const router = express.Router();
const CustomProjectRequest = require('../models/CustomProjectRequest');

router.get('/', async (req, res) => {
  const requests = await CustomProjectRequest.find();
  res.json(requests);
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  await CustomProjectRequest.findByIdAndDelete(id);
  res.json({ message: 'Request deleted successfully' });
});

export const createCustomRequest = async (req, res) => {
  try {

    const { title } = req.body;

    const request = await CustomProjectRequest.create({
      title
    });

    res.json(request);

  } catch (error) {
    console.log("CUSTOM REQUEST ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = router;
