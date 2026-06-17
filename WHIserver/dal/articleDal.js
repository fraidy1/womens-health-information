const db = require('../models/index')
const{Op}=require('sequelize')
const Article = db.article

// @desc Get all articls
// @route GET /aricle
// @access Private

class ArticlesDataAccessor {

getAllArticlesDal = async () => {
    const res = await Article.findAll({});
    return res;

}

addNewArticleDal = async (req, res) => {
    res=await Article.create(req);
    console.log("addNewArticleDal",res,"addNewArticleDal");
    return res; 
}

updateArticleDal = async (data, id) => {
    console.log('---------------updateArticleByIdDal-------------');
    const res = await Article.update(data, { where: { idarticle: id } })
    return res
}

updateArticleByIdDal = async (data, id) => {
    return this.updateArticleDal(data, id)
}


deleteArticleByIdDal = async (idarticle) => {
    await Article.destroy({
        where: {
            idarticle: idarticle
        }
    });
}
getArticleByIdDal=async(idarticle)=>{
    let res=await Article.findOne({where:{idarticle:idarticle}})
    return res
}
getArticlesBySearchDal=async(keyWord)=>{
    const searchValue = `%${keyWord}%`;

    return await Article.findAll({
        where: {
            [Op.or]: [
                { title: { [Op.like]: searchValue } },
                { content: { [Op.like]: searchValue } },
                { author: { [Op.like]: searchValue } },
            ],
        }
     })
}


}

const articlesDataAccessor= new ArticlesDataAccessor();
module.exports = articlesDataAccessor


// [Op.or]:[{name:{[Op.like]:`%${keyWord}%`}},
//             {company:{[Op.like]:`%${keyWord}%`}}]