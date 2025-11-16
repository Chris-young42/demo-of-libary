// 引入 Multer，用于处理文件上传
import * as multer from "multer";

// 引入 Node.js 文件系统模块，用于创建目录等操作
import * as fs from 'fs';

/**
 * 自定义存储策略
 * 使用 multer.diskStorage 将上传的文件保存到本地磁盘
 */
const storage = multer.diskStorage({
    /**
     * destination 回调函数
     * 决定上传文件保存的目录
     * @param req - 请求对象
     * @param file - 上传的文件对象
     * @param cb - Multer 回调函数，第一个参数是错误，第二个参数是目标目录
     */
    destination: function (req, file, cb) {
        try {
            // 尝试创建 uploads 文件夹
            // 如果文件夹已经存在，会抛出异常，因此用 try/catch 捕获
            fs.mkdirSync('uploads');
        } catch(e) {
            // 忽略错误，保证目录存在或已存在时不影响程序
        }

        // 告诉 Multer 文件上传保存到 'uploads' 目录
        cb(null, 'uploads')
    },

    /**
     * filename 回调函数
     * 决定上传文件保存的名字
     * @param req - 请求对象
     * @param file - 上传的文件对象
     * @param cb - Multer 回调函数，第一个参数是错误，第二个参数是文件名
     */
    filename: function (req, file, cb) {
        // 生成唯一文件名，防止文件覆盖
        // 格式：时间戳-随机数-原文件名
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9) + '-' + file.originalname

        // 返回最终的文件名
        cb(null, uniqueSuffix)
    }
});

// 导出 storage，用于 NestJS 的 FileInterceptor
export { storage };
