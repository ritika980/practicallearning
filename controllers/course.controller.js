const Course = require("../models/course.model");

exports.createCourse = async (req, res) => {
  try {

    const { title, description, duration, price } = req.body;

    if (!title || !price) {
      return res.status(400).json({
        message: "Title and price are required",
      });
    }

    console.log("BODY RECEIVED:", req.body);

    const course = await Course.create({
      title,
      description,
      duration,
      price,
      createdBy: req.user?.id,
    });

    res.status(201).json(course);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getAllCourses = async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 2;
    const keyword = req.query.keyword || "";

    const courses = await Course.find({
      title: { $regex: keyword, $options: "i" }
    })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json(courses);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getCourseById = async (req, res) => {
  try {

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.status(200).json(course);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.updateCourse = async (req, res) => {
  try {

    const { title, description, duration, price } = req.body;

    const update = {};

    if (title) update.title = title;
    if (description) update.description = description;
    if (duration) update.duration = duration;
    if (price) update.price = price;

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      update,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.status(200).json({
      message: "Course updated",
      course
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.deleteCourse = async (req, res) => {
  try {

    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.status(200).json({
      message: "Course deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};