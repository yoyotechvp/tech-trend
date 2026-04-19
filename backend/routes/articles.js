const express = require('express');
const { auth, admin } = require('../middleware/auth');
const Article = require('../models/Article');

const router = express.Router();

// 获取所有文章（公开）
router.get('/', async (req, res) => {
  try {
    const articles = await Article.find().sort({ date: -1 });
    res.json(articles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '服务器内部错误' });
  }
});

// 根据分类获取文章（公开）
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const articles = await Article.find({ category }).sort({ date: -1 });
    res.json(articles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '服务器内部错误' });
  }
});

// 获取单个文章（公开）
router.get('/:id', async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: '文章不存在' });
    }
    res.json(article);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '服务器内部错误' });
  }
});

// 创建文章（需要管理员权限）
router.post('/', auth, admin, async (req, res) => {
  const { title, summary, category, image, content } = req.body;

  try {
    const newArticle = new Article({
      title,
      summary,
      category,
      image,
      content,
    });

    const savedArticle = await newArticle.save();
    res.json(savedArticle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '服务器内部错误' });
  }
});

// 更新文章（需要管理员权限）
router.put('/:id', auth, admin, async (req, res) => {
  const { title, summary, category, image, content } = req.body;

  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: '文章不存在' });
    }

    // 更新文章信息
    article.title = title || article.title;
    article.summary = summary || article.summary;
    article.category = category || article.category;
    article.image = image || article.image;
    article.content = content || article.content;

    const updatedArticle = await article.save();
    res.json(updatedArticle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '服务器内部错误' });
  }
});

// 删除文章（需要管理员权限）
router.delete('/:id', auth, admin, async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: '文章不存在' });
    }

    await article.remove();
    res.json({ message: '文章删除成功' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '服务器内部错误' });
  }
});

module.exports = router;