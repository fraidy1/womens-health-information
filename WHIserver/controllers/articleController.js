const ArticleDal = require("../dal/articleDal");
const Article = require("../models/article");
const { normalizePictureFilename, resolvePicture } = require("../utils/picture");

// @desc Get all articls
// @route GET /aricle
// @access Private

class ArticleController {

    getAllArticles = async (req, res) => {
        const articles = await ArticleDal.getAllArticlesDal();
        console.log(articles)
        if (!articles?.length) {
            return res.status(400).json({ message: 'No articles found😢' })
        }

        return res.json(articles);
    }

    addNewArticle = async (req, res) => {
        console.log("addNewArticle");
        const { idsubject, title, content, picture, author, grade } = req.body
        const normalizedPicture = normalizePictureFilename(picture);

        if (!idsubject || !normalizedPicture) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }

        const article = await ArticleDal.addNewArticleDal({
            idsubject,
            title,
            content,
            picture: normalizedPicture,
            author,
            grade,
        })
        console.log("addNewArticle1",article,"addNewArticle1")
        if (article) { // Created
            console.log("addNewArticle2",article,"addNewArticle2")
            return res.status(201).json({ message: 'New article created' })
        } else {
            console.log("addNewArticle3")
            return res.status(400).json({
                message: 'Invalid article data received'
            })
        }

    }

    updateArticle = async (req, res) => {
        const { idarticle, idsubject, title, content, picture, author, grade } = req.body
        if (!idarticle) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }

        const existing = await ArticleDal.getArticleByIdDal(idarticle);
        if (!existing) {
            return res.status(400).json({ message: 'article not found' })
        }

        const current = existing.get ? existing.get({ plain: true }) : existing;
        const resolvedPicture = resolvePicture(picture, current.picture);

        await ArticleDal.updateArticleDal(
            {
                idsubject: idsubject ?? current.idsubject,
                title: title ?? current.title,
                content: content ?? current.content,
                picture: resolvedPicture,
                author: author ?? current.author,
                grade: grade ?? current.grade,
            },
            idarticle
        );

        return res.json({ message: 'article updated' })
    }


    deleteArticleById = async (req, res) => {
        const idarticle = req.params.idarticle
        // Confirm data
        if (!idarticle) {
            return res.status(400).json({ message: 'article ID required' })
        }
        await ArticleDal.deleteArticleByIdDal(idarticle);
        return res.json(`article with ID ${idarticle} deleted`)
    }
    getArticesBySubject = async (req, res) => {
        const { idsubject } = req.params.idsubject
        console.log(idsubject)
        if (!idsubject) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }
        const articles = await ArticleDal.getArticesBySubjectDal(idsubject);
        if (!articles.length) {
            return res.status(400).json({ message: 'articles not found' })
        }
        res.json(articles)
    }
    getArticleById = async (req, res) => {
        const idarticle = req.params.idarticle
        if (!idarticle) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }
        const article = await ArticleDal.getArticleByIdDal(idarticle);
        if (!article) {
            return res.status(400).json({ message: 'article not found' })
        }
        res.json(article)
    }
    getArticleBySearch = async (req, res) => {
        try {
            const keyWord = req.query.keyWord;
            console.log(keyWord);
            if (!keyWord) {
                const articles = await ArticleDal.getAllArticlesDal();
                return res.json(articles);
            }

            const articlesFromSearch = await ArticleDal.getArticlesBySearchDal(keyWord);
            return res.json(articlesFromSearch)
        } catch (err) {
            console.log(err);
            return res.status(500).json({ message: 'Article search failed' });
        }
    }

}
const articleController = new ArticleController();
module.exports = articleController;