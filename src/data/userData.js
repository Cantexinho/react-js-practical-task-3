export const fetchUsersFromAPI = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const apiUsers = await response.json();

    const extendedUsers = [];

    for (let i = 0; i < 100; i++) {
      const baseUser = apiUsers[i % 10];
      const suffix = i >= 10 ? ` ${Math.floor(i / 10) + 1}` : "";

      extendedUsers.push({
        id: i + 1,
        name: baseUser.name + suffix,
        email: `${baseUser.email.split("@")[0]}${
          suffix ? suffix.replace(" ", "") : ""
        }@${baseUser.email.split("@")[1]}`,
        city: baseUser.address.city + suffix,
      });
    }

    return extendedUsers;
  } catch (error) {
    console.error("Failed to fetch users from API:", error);
    return [];
  }
};
