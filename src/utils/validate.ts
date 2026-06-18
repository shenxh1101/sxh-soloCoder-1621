import { CreateActivityForm, ValidationResult } from '@/types';
import { isFutureDate } from './date';

export const validateActivityForm = (form: CreateActivityForm): ValidationResult => {
  if (!form.destination || form.destination.trim() === '') {
    return {
      valid: false,
      message: '目的地不能为空，请填写露营目的地'
    };
  }

  if (!form.title || form.title.trim() === '') {
    return {
      valid: false,
      message: '活动标题不能为空'
    };
  }

  if (!form.startDate) {
    return {
      valid: false,
      message: '请选择出发日期'
    };
  }

  if (!isFutureDate(form.startDate)) {
    return {
      valid: false,
      message: '出发日期必须是未来的日期，请重新选择'
    };
  }

  if (!form.endDate) {
    return {
      valid: false,
      message: '请选择结束日期'
    };
  }

  if (form.endDate < form.startDate) {
    return {
      valid: false,
      message: '结束日期不能早于出发日期'
    };
  }

  if (!form.maxParticipants || form.maxParticipants <= 0) {
    return {
      valid: false,
      message: '人数上限必须是正整数'
    };
  }

  if (!Number.isInteger(Number(form.maxParticipants))) {
    return {
      valid: false,
      message: '人数上限必须是整数'
    };
  }

  if (form.maxParticipants > 100) {
    return {
      valid: false,
      message: '人数上限不能超过100人'
    };
  }

  return { valid: true };
};

export const validateRating = (rating: number): ValidationResult => {
  if (rating < 1 || rating > 5) {
    return {
      valid: false,
      message: '评分必须在1-5分之间'
    };
  }
  return { valid: true };
};
