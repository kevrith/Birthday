export const loadUsers = async () => {
  try {
    const result = await window.storage.get('birthday-users');
    if (result) {
      return JSON.parse(result.value);
    }
    return {};
  } catch (error) {
    console.log('No existing users found');
    return {};
  }
};

export const saveUsers = async (users) => {
  try {
    await window.storage.set('birthday-users', JSON.stringify(users));
    return true;
  } catch (error) {
    console.error('Failed to save users:', error);
    return false;
  }
};