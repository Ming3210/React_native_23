import axiosInstance from '@/utils/axiosInstance';
export const getAllContact = async () => {
  const res = await axiosInstance.get('contacts');

  return res.data.data;
};

export const addContact = async (data: any) => {
  const res = await axiosInstance.post('contacts', data);
  return res.data.data;
};

export const updateContact = async (id: string, data: any) => {
  const res = await axiosInstance.put(`contacts/${id}`, data);
  return res.data.data;
};

export const deleteContact = async (id: string) => {
  const res = await axiosInstance.delete(`contacts/${id}`);
  return res.data.data;
};

export const blockContact = async (id: string) => {
  const res = await axiosInstance.put(`contacts/${id}/toggle-block`);
  return res.data.data;
};
