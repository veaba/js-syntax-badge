import type { Badge } from '../constants'

interface ObjectConfig {
  isStaticMethod: boolean
  isInstanceMethod: boolean
  description: string
  badge: Badge
  /**
   * 使用实例
   */
  example: string
  /**
   * @desc mdn 链接
   */
  mdn: string
}

export const ObjectIsMethod: ObjectConfig = {
  isStaticMethod: true,
  isInstanceMethod: false,
  description: '判读对象是否为同一个',
  badge: 'ES6',
  example: `Object.is({}, {a:2})`,
  mdn: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/is',
}

export const es6ObjectKeywords: string[] = ['Object.is']

export const es6Object: Readonly<Record<string, ObjectConfig>> = {
  'Object.is': ObjectIsMethod,
}
