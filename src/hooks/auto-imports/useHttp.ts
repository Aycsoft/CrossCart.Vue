/**
 * @Description: 封装 Axios 实例，提供 HTTP 请求功能
 * @Date 2025-07-22
 * @Author Yang
 */
import type { AxiosInstance } from 'axios'
import request from '@/utils/http'

export default function useHttp(): AxiosInstance {
  return request.http
}
