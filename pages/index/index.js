Page({
  data: {
    currentTab: 0,
    postContent: '',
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
      },
      {
        id: 3,
        username: '杨戬',
        avatar: '/images/yangjian.jpg',
        time: '昨天',
        content: '和哮天犬在度假，这家伙看到海太兴奋了，直接跳进去游泳，结果被浪打翻了！🐕‍🦺🌊 #度假时光 #哮天犬的快乐',
        image: '/images/vacation.jpg',
        likes: 35,
        liked: false,
        showComments: false,
        comments: [],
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
      username: '我',
      avatar: '/images/my-avatar.jpg',
      time: '刚刚',
      content: this.data.postContent,
      image: '',
      likes: 0,
      liked: false,
      showComments: false,
      comments: [],
      newComment: ''
    };

    this.setData({
      posts: [newPost, ...this.data.posts],
      postContent: ''
    });

    wx.showToast({
      title: '发布成功',
      icon: 'success'
    });
  },

  // 添加图片
  addImage: function() {
    wx.showToast({
      title: '图片功能开发中',
      icon: 'none'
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

    this.setData({ posts });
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

    this.setData({ posts });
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
          username: '我',
          avatar: '/images/my-avatar.jpg',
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

    this.setData({ posts });
  }
});