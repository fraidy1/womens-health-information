const db = require('../models/index')
const { Op } = require('sequelize')
const Course = db.course


class CourseDataAccessor{
 getAllCoursesDal = async () => {
    const courses = await Course.findAll({});
   return courses;
}

getCoursesBySearchDal = async (keyWord) => {
    const searchValue = `%${keyWord}%`;

    return await Course.findAll({
        where: {
            [Op.or]: [
                { topic: { [Op.like]: searchValue } },
                { lecturer: { [Op.like]: searchValue } },
                { address: { [Op.like]: searchValue } },
            ],
        },
    });
}


 addNewCourseDal = async (req,res) => {
    
    res = await Course.create(req)
    return res;

}
getCourseByIdDal= async (idcourse) => {
     const res=await Course.findOne({where:{idcourse:idcourse}})
     return res
}

updateCourseByIdDal = async (data, id) => {
    const res = await Course.update(data, { where: { idcourse: id }})
    return res
}

 deleteCourseByIdDal = async (idcourse) => {
    console.log("idcourseidcourseidcourse",idcourse);
    await Course.destroy({
        where: {
            idcourse: idcourse
        }
    });
    }
    getMaxRegistersByIdDal=async(idcourse)=>{
        const course=await Course.findOne({where:{idcourse:idcourse}, attributes: ['maxRegisters'] });
        var res = course.dataValues.maxRegisters
        return res
    }
    


}
const courseDataAccessor= new CourseDataAccessor();
module.exports = courseDataAccessor
