import Enquiry from '../models/enquiry.model.js';

// In-memory fallback database
const inMemoryEnquiries = [];

export const createEnquiry = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // 1. Basic validation
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed: All fields (name, email, phone) are required',
      });
    }

    // 2. Email format validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed: Invalid email format',
      });
    }

    // 3. Phone validation: min 10 digits (and should be clean digit sequence)
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed: Phone number must contain at least 10 digits',
      });
    }

    // Check if we are connected to MongoDB
    // Mongoose connection states: 0 = disconnected, 1 = connected
    const isDbConnected = req.app.get('dbConnected');

    let savedEnquiry;
    if (isDbConnected) {
      const newEnquiry = new Enquiry({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
      });
      savedEnquiry = await newEnquiry.save();
      console.log(`📝 Saved enquiry to MongoDB: ${savedEnquiry.email}`);
    } else {
      // In-memory storage fallback
      savedEnquiry = {
        _id: `mem_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        createdAt: new Date(),
      };
      inMemoryEnquiries.push(savedEnquiry);
      console.log(`💾 Saved enquiry to In-Memory store (Total: ${inMemoryEnquiries.length}): ${savedEnquiry.email}`);
    }

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: savedEnquiry,
    });

  } catch (error) {
    console.error('❌ Error handling enquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error occurred',
      error: error.message,
    });
  }
};

// Optional: Endpoint to view current enquiries (highly useful for verification!)
export const getEnquiries = async (req, res) => {
  try {
    const isDbConnected = req.app.get('dbConnected');
    let enquiries;

    if (isDbConnected) {
      enquiries = await Enquiry.find().sort({ createdAt: -1 });
    } else {
      enquiries = [...inMemoryEnquiries].sort((a, b) => b.createdAt - a.createdAt);
    }

    return res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve enquiries',
      error: error.message,
    });
  }
};
