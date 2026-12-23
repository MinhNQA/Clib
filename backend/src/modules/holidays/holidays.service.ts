import { HolidayModel } from './holiday.model.js';
import { assertValidObjectId, Errors } from '../../shared/errors.js';
import { auditService } from '../audit/audit.service.js';

function isValidCalendarDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export const holidaysService = {
  async list() {
    return HolidayModel.find({}).sort({ date: 1 }).lean();
  },

  async getHolidayDateSet(): Promise<Set<string>> {
    const items = await HolidayModel.find({}).select('date').lean();
    return new Set(items.map((h) => h.date));
  },

  async create(date: string, name: string, actorId: string) {
    const cleanDate = date.trim();
    const cleanName = name.trim();
    if (!isValidCalendarDate(cleanDate)) {
      throw Errors.validation('Ngày nghỉ lễ không hợp lệ (định dạng YYYY-MM-DD)');
    }
    if (cleanName.length < 1 || cleanName.length > 100) {
      throw Errors.validation('Tên ngày nghỉ lễ phải từ 1–100 ký tự');
    }

    const existing = await HolidayModel.findOne({ date: cleanDate }).lean();
    if (existing) {
      throw Errors.conflict(
        'HOLIDAY_ALREADY_EXISTS',
        `Ngày nghỉ lễ ${cleanDate} đã tồn tại`
      );
    }

    const holiday = await HolidayModel.create({
      date: cleanDate,
      name: cleanName,
    });

    await auditService.log({
      actorId,
      actorRole: 'AD',
      action: 'HOLIDAY_CREATED',
      targetType: 'Holiday',
      targetId: String(holiday._id),
      reason: `${cleanDate} - ${cleanName}`,
    });

    return holiday;
  },

  async remove(holidayId: string, actorId: string) {
    assertValidObjectId(holidayId, 'holidayId');
    const deleted = await HolidayModel.findByIdAndDelete(holidayId);
    if (!deleted) {
      throw Errors.notFound('Holiday');
    }

    await auditService.log({
      actorId,
      actorRole: 'AD',
      action: 'HOLIDAY_DELETED',
      targetType: 'Holiday',
      targetId: holidayId,
      reason: `${deleted.date} - ${deleted.name}`,
    });

    return { deleted: true, id: holidayId };
  },
};
