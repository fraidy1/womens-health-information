const CourseDal=require("../dal/courseDal");
const { resolvePicture } = require("../utils/picture");


class CourseController {
getAllCourses = async (req, res) => {
    
    const courses = await CourseDal.getAllCoursesDal({});
    console.log(courses) 
    
    console.log(courses?.length) 
    if (!courses?.length) {
        return res.status(400).json({ message: 'No courses found' })
    }
    return res.json(courses);
}

getCoursesBySearch = async (req, res) => {
    const keyWord = req.query.keyWord;

    if (!keyWord) {
        const courses = await CourseDal.getAllCoursesDal();
        return res.json(courses);
    }

    const coursesFromSearch = await CourseDal.getCoursesBySearchDal(keyWord);
    return res.json(coursesFromSearch);
}


addNewCourse = async (req, res) => {
    const {lecturer, maxRegisters, cost, numLecture, idsubject, picture, address, minage, maxage,topic } = req.body
    console.log(req.body);
   
    if (!idsubject) {
        console.log("ssssss")
        return res.status(400).json({
            message: 'All fields are required'
        })
    }
    console.log(idsubject)
    const course = await CourseDal.addNewCourseDal({lecturer, maxRegisters, cost, numLecture, idsubject, picture, address, minage, maxage,topic  })
    if (course) { 
        return res.status(201).json({ message: 'New course created' })
    } else {
        return res.status(400).json({
            message: 'Invalid course data received'
        })
    }

}
getCourseById = async (req,res)=>{
    const  idcourse = req.params.idcourse
    console.log("getCourseById",idcourse);
    if (!idcourse) {
        return res.status(400).json({ message: 'course ID required' })
    }
    const course =await CourseDal.getCourseByIdDal(idcourse);
    
        if (!course) {
            return res.status(400).json({ message: 'course not found' })
        }
        res.json(course)

}
updateCourseById = async (req, res) => {
    const { idcourse, lecturer, maxRegisters, cost, numLecture, idsubject, picture, address, minage, maxage, topic } = req.body

    if (!idcourse) {
        return res.status(400).json({
            message: 'All fields are required'
        })
    }

    const existing = await CourseDal.getCourseByIdDal(idcourse);
    if (!existing) {
        return res.status(400).json({ message: 'course not found' })
    }

    const current = existing.get ? existing.get({ plain: true }) : existing;
    const resolvedPicture = resolvePicture(picture, current.picture);

    await CourseDal.updateCourseByIdDal(
        {
            lecturer: lecturer ?? current.lecturer,
            maxRegisters: maxRegisters ?? current.maxRegisters,
            cost: cost ?? current.cost,
            numLecture: numLecture ?? current.numLecture,
            idsubject: idsubject ?? current.idsubject,
            picture: resolvedPicture,
            address: address ?? current.address,
            minage: minage ?? current.minage,
            maxage: maxage ?? current.maxage,
            topic: topic ?? current.topic,
        },
        idcourse
    );

    return res.json({ message: 'course updated' })
}

 deleteCourseById = async (req, res) => {
    const  idcourse = req.params.idcourse
    console.log("11idcourseidcourseidcourse",idcourse);
    if (!idcourse) {
        return res.status(400).json({ message: 'course ID required' })
    }
    await CourseDal.deleteCourseByIdDal(idcourse);
    console.log("33idcourseidcourseidcourse",idcourse);
    res.json(`course with ID ${idcourse} deleted`)
}

}CourseController

const courseController = new CourseController();
module.exports = courseController;