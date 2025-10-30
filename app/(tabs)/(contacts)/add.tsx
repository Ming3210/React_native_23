// app/(tabs)/(contacts)/add.tsx
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'expo-router';
import React from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import ContactForm from '../../../components/ContactForm';
import { useContactData } from '../../../hooks/useContactData';
import { ContactFormData, ContactTag } from '../../../types';

// Regex đơn giản cho SĐT Việt Nam
const phoneRegExp =
  /^(0|\+84)(3[2-9]|5[6|8|9]|7[0|6-9]|8[1-9]|9[0-9])[0-9]{7}$/;

// Định nghĩa schema validation
const schema = yup.object().shape({
  name: yup
    .string()
    .required('Tên là bắt buộc')
    .min(3, 'Tên phải có ít nhất 3 ký tự'),
  phone: yup
    .string()
    .required('SĐT là bắt buộc')
    .matches(phoneRegExp, 'Số điện thoại không hợp lệ'),
  tag: yup.string().oneOf(Object.values(ContactTag)).required(),
});

export default function AddContactScreen() {
  const router = useRouter();
  const { addContact } = useContactData();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      tag: ContactTag.FRIEND,
    },
  });

  // Giả lập hàm submit
  const onSubmit = (data: ContactFormData) => {
    console.log('📤 Gửi dữ liệu thêm mới:', data);
    const newData = {
      id: Date.now().toString(),
      ...data,
      isBlocked: false,
    };
    addContact(newData, {
      onSuccess: () => {
        console.log('✅ Thêm thành công');
        router.back();
      },
      onError: (err) => {
        console.error('❌ Lỗi thêm mới:', err);
      },
    });
  };

  return (
    <ContactForm
      control={control}
      errors={errors}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
}
