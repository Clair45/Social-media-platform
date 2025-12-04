Page({
  // ✅ 第一步：添加 onLoad，用于初始化 myPosts（只包含孙悟空的动态）
  onLoad: function () {
    const myPosts = this.data.posts.filter(post => post.username === '孙悟空');
    this.setData({
      myPosts: myPosts
    });
  },
  data: {
    currentTab: 0,
    currentUser: '孙悟空',
    postContent: '',
    tempImages: [], // 新增：存放用户选择待上传的图片临时路径
    myPosts: [ /* 只有孙悟空的动态 */ ],
    posts: [
      {
        id: 1,
        username: '孙悟空',
        avatar: '/images/sunwukong.jpg',
        time: '2小时前',
        content: '今天在蟠桃园遇到八戒，这家伙又想偷吃仙桃！被我抓个正着，看他那窘样笑死我了！🍑🐷',
        image: '/images/孙悟空.jpg',
        likes: 12,
        liked: false,
        showComments: false,
        comments: [
          {
            username: '八戒',
            avatar: '/images/bajie.jpg',
            text: '大师兄，我这不是帮你尝尝熟没熟嘛！😋'
          },
          {
            username: '哪吒',
            avatar: '/images/nezha.jpg',
            text: '哈哈哈，八戒你又来这套！🍑'
          }
        ],
        newComment: ''
      },
      {
        id: 2,
        username: '哪吒',
        avatar: '/images/nezha.jpg',
        time: '5小时前',
        content: '今天和敖丙一起去秋游，风火轮平衡车速度太快，差点把他甩飞了！还好我及时抓住了他！🌊🔥 #风火轮 #秋游趣事',
        image: '/images/哪吒.jpg',
        likes: 28,
        liked: false,
        showComments: false,
        comments: [
          {
            username: '敖丙',
            avatar: '/images/aobing.jpg',
            text: '下次还是让我带你吧，我的龙比较稳！🐉'
          }
        ],
        newComment: ''
      }
    ]
  },

  // 切换导航标签
  switchTab: function(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      currentTab: parseInt(tab)
    });
  },

  // 输入动态内容
  onInput: function(e) {
    this.setData({
      postContent: e.detail.value
    });
  },

  // 发布动态
  publishPost: function() {
    if (!this.data.postContent.trim()) {
      wx.showToast({
        title: '请输入内容',
        icon: 'none'
      });
      return;
    }

    const newPost = {
      id: Date.now(),
      username: '孙悟空',
      avatar: '/images/sunwukong.jpg',
      time: '刚刚',
      content: this.data.postContent,
      // 如果有图片则传数组，可优化为单个 string 或 array
      // image: this.data.tempImages.length > 0 ? this.data.tempImages : '', 
      likes: 0,
      liked: false,
      showComments: false,
      comments: [],
      newComment: '',
      images: this.data.tempImages // ✅ 新增字段，用于存放图片路径数组
    };

    // 清空临时图片
    const newTempImages = [];

    const newPosts = [newPost, ...this.data.posts];
    this.updatePostsAndMyPosts(newPosts); // 同步到我的以及朋友圈
    // postContent 不在 posts 里，需单独设置
    this.setData({ postContent: '',
                   tempImages: newTempImages
    }); 

    wx.showToast({
      title: '发布成功',
      icon: 'success'
    });
  },

  // 添加图片
  addImage: function() {
    const that = this;
    wx.chooseMedia({
      count: 9, // 最多选择9张
      mediaType: ['image'],
      sourceType: ['album', 'camera'], // 相册和拍照
      success(res) {
        const tempFilePaths = res.tempFiles.map(file => file.tempFilePath);
        const newTempImages = [...that.data.tempImages, ...tempFilePaths];
        that.setData({
          tempImages: newTempImages
        });
      },
      fail(err) {
        console.error('选择图片失败：', err);
        wx.showToast({
          title: '选择图片失败',
          icon: 'none'
        });
      }
    });
  },

  // 添加表情
  addEmoji: function() {
    wx.showToast({
      title: '表情功能开发中',
      icon: 'none'
    });
  },

  // 点赞功能
  likePost: function(e) {
    const postId = e.currentTarget.dataset.id;
    const posts = this.data.posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.liked ? post.likes - 1 : post.likes + 1,
          liked: !post.liked
        };
      }
      return post;
    });
    // this.setData({ posts });
    // 同时更新 posts 和 myPosts
    this.updatePostsAndMyPosts(posts); 
  },

  // 切换评论显示
  toggleComment: function(e) {
    const postId = e.currentTarget.dataset.id;
    const posts = this.data.posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          showComments: !post.showComments
        };
      }
      return post;
    });
    this.updatePostsAndMyPosts(posts); // 同时更新

    // this.setData({ posts });
  },

  // 评论输入
  onCommentInput: function(e) {
    const postId = e.currentTarget.dataset.id;
    const value = e.detail.value;
    
    const posts = this.data.posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          newComment: value
        };
      }
      return post;
    });

    this.setData({ posts });
  },

  // 添加评论
  addComment: function(e) {
    const postId = e.currentTarget.dataset.id;
    const posts = this.data.posts.map(post => {
      if (post.id === postId && post.newComment.trim()) {
        const newComment = {
          username: '孙悟空',
          avatar: '/images/sunwukong.jpg',
          text: post.newComment
        };
        
        return {
          ...post,
          comments: [...post.comments, newComment],
          newComment: ''
        };
      }
      return post;
    });
    this.updatePostsAndMyPosts(posts); // ✅ 同时更新

    // this.setData({ posts });
  },

  // 点击用户头像（预留跳转个人空间）
  navigateToAvatar(e) {
    const user = e.currentTarget.dataset.user;
    console.log('点击头像，进入用户：', user);
    // TODO: 可跳转到用户个人主页
  },

  // 点击用户信息区域（浏览动态内容，不跳转）
  navigateToProfile(e) {
    // 默认不跳转，只用于展示
  },

  // 统一更新 posts 和 myPosts 的方法
  updatePostsAndMyPosts: function(newPosts) {
    this.setData({
      posts: newPosts,
      myPosts: newPosts.filter(post => post.username === '孙悟空') // 只包含孙悟空的动态
    });
  },    
  // 点击临时图片（tempImages中的图片）放大预览
  previewTempImage: function(e) {
    const src = e.currentTarget.dataset.src; // 获取点击的图片路径
    const urls = e.currentTarget.dataset.urls; // 该动态的全部图片数组
    wx.previewImage({
      current: src,                // 当前显示的图片
      urls:urls
      // urls: this.data.tempImages   // 所有可预览的图片（即 tempImages 数组）
    });
  },
  // 点击发布后的图片，放大预览
  previewPostImage: function(e) {
    const current = e.currentTarget.dataset.current;
    const urls = e.currentTarget.dataset.urls;
    wx.previewImage({
      current: current,
      urls: urls
    });
  },
  // 删除某张临时图片（通过索引）
  deleteTempImage: function(e) {
    const index = e.currentTarget.dataset.index; // 获取要删除的图片索引
    const tempImages = [...this.data.tempImages]; // 拷贝原数组
    tempImages.splice(index, 1); // 删除指定索引的图片
    this.setData({
      tempImages: tempImages // 更新数据
    });
  }

});

