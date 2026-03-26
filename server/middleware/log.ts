export default defineEventHandler((event) => {
  console.log('');
  console.log('✨log-start✨');
  console.log('当前访问的路径是' + getRequestURL(event));
  console.log('✨log-end✨');
});
