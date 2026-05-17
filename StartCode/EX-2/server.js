// server.js
import express from "express";
import courses from "./course.js";
import logger from "./logger.js";
import validateQuery from "./validateQuery.js";


const app = express();
const PORT = 3000;


app.use(logger);         


app.get('/departments/:dept/courses', validateQuery, (req, res) => {
    const { dept } = req.params;
    const { level, semester, instructor } = req.query;

   
    const { min, max } = req.parsedCredits;

   
    let filteredCourses = courses.filter(
        course => course.department.toLowerCase() === dept.toLowerCase()
    );


    if (level) {
        filteredCourses = filteredCourses.filter(
            course => course.level === level
        );
    }

    if (min !== undefined) {
        filteredCourses = filteredCourses.filter(
            course => course.credits >= min
        );
    }

    if (max !== undefined) {
        filteredCourses = filteredCourses.filter(
            course => course.credits <= max
        );
    }

    if (semester) {
        filteredCourses = filteredCourses.filter(
            course => course.semester === semester
        );
    }

    if (instructor) {
   
        filteredCourses = filteredCourses.filter(
            course => course.instructor.toLowerCase().includes(instructor.toLowerCase())
        );
    }


    if (filteredCourses.length === 0) {
        return res.status(404).json({
            results: [],
            meta: { total: 0 },
            message: "No courses found matching the given criteria"
        });
    }


    res.json({
        results: filteredCourses,
        meta: {
            total: filteredCourses.length
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});