export default defineEventHandler((event) => {
  console.log('');
  console.log('✨auth-start✨');
  event.context.auth = { user: 123 };
  console.log('✨auth-end✨');
});
