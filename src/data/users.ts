export interface UserSummary {
  name: string;
  picture: string;
}

export interface Contact {
  user: UserSummary;
  type: string;
}

export interface RecentUser extends Contact {
  time: number;
}

export const users = {
  nick: { name: 'Nick Jones', picture: 'assets/images/nick.png' },
  eva: { name: 'Eva Moor', picture: 'assets/images/eva.png' },
  jack: { name: 'Jack Williams', picture: 'assets/images/jack.png' },
  lee: { name: 'Lee Wong', picture: 'assets/images/lee.png' },
  alan: { name: 'Alan Thompson', picture: 'assets/images/alan.png' },
  kate: { name: 'Kate Martinez', picture: 'assets/images/kate.png' },
};

const types = {
  mobile: 'mobile',
  home: 'home',
  work: 'work',
};

export const contacts: Contact[] = [
  { user: users.nick, type: types.mobile },
  { user: users.eva, type: types.home },
  { user: users.jack, type: types.mobile },
  { user: users.lee, type: types.mobile },
  { user: users.alan, type: types.home },
  { user: users.kate, type: types.work },
];

const time = new Date();
export const recentUsers: RecentUser[] = [
  { user: users.alan, type: types.home, time: time.setHours(21, 12) },
  { user: users.eva, type: types.home, time: time.setHours(17, 45) },
  { user: users.nick, type: types.mobile, time: time.setHours(5, 29) },
  { user: users.lee, type: types.mobile, time: time.setHours(11, 24) },
  { user: users.jack, type: types.mobile, time: time.setHours(10, 45) },
  { user: users.kate, type: types.work, time: time.setHours(9, 42) },
  { user: users.kate, type: types.work, time: time.setHours(9, 31) },
  { user: users.jack, type: types.mobile, time: time.setHours(8, 0) },
];

export function getUsers() {
  return users;
}

export function getContacts() {
  return contacts;
}

export function getRecentUsers() {
  return recentUsers;
}
