// hooks/useContactData.ts
import {
  addContact,
  blockContact,
  deleteContact,
  getAllContact,
  updateContact,
} from '@/apis/contact.api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Contact } from '../types';

// Dữ liệu fix cứng ban đầu
let internalContacts: any = getAllContact();

// Đây là một "giả-singleton" hook để giữ state khi chuyển tab
// Trong app thật, bạn sẽ dùng Context, Zustand, Redux...
export const useContactData = () => {
  const queryClient = useQueryClient();

  // Lấy danh sách contact
  const {
    data: contacts = [],
    isLoading,
    isError,
  } = useQuery<any>({
    queryKey: ['contacts'],
    queryFn: getAllContact,
  });

  // ➕ Thêm contact
  const addContactMutation = useMutation({
    mutationFn: (data: any) => addContact(data),
    onSuccess: (newContact) => {
      queryClient.setQueryData<Contact[]>(['contacts'], (old = []) => [
        newContact,
        ...old,
      ]);
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
  });

  // ✏️ Cập nhật contact
  const updateContactMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      updateContact(id, data),
    onSuccess: (updatedContact) => {
      queryClient.setQueryData<Contact[]>(['contacts'], (old = []) =>
        old.map((c) => (c.id === updatedContact.id ? updatedContact : c))
      );
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
  });

  // ❌ Xoá contact
  const deleteContactMutation = useMutation({
    mutationFn: (id: string) => deleteContact(id),
    onSuccess: (_, id) => {
      queryClient.setQueryData<Contact[]>(['contacts'], (old = []) =>
        old.filter((c: any) => c.id !== id)
      );
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
  });
  // 🔒 Toggle block/unblock
  const toggleBlockMutation = useMutation({
    mutationFn: (id: string) => blockContact(id),
    onSuccess: (updatedContact) => {
      queryClient.setQueryData<Contact[]>(['contacts'], (old = []) =>
        old.map((c) => (c.id === updatedContact.id ? updatedContact : c))
      );
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
  });

  return {
    contacts,
    isLoading,
    isError,
    toggleBlockStatus: toggleBlockMutation.mutate,
    addContact: addContactMutation.mutate,
    updateContact: updateContactMutation.mutate,
    deleteContact: deleteContactMutation.mutate,
  };
};
