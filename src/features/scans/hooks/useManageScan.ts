import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { scansApi } from "../api/scans.api";
import { ScanFormData, ScanSchedule } from "../types/scans.types";
import { ApiService } from "../../../core/api/apiService";

export const useManageScan = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { setSnackbar } = useAlert((state) => state);

  const handleSuccess = (scanId: number, historyId: number) => {
    queryClient.invalidateQueries({ queryKey: ["scans"] });
    setSnackbar({
      open: true,
      message: "Scan started successfully!",
      severity: "success",
    });
    navigate(`/scans/${scanId}/loading?historyID=${historyId}`);
    if (onSuccess) {
      onSuccess();
    }
  };

  const prepareScheduleData = (
    data: Partial<ScanFormData>
  ): Partial<ScanSchedule> => {    
    if (data.scan_frequency === "custom") {
      return {
        scan_frequency: data.scan_frequency,
        custom_start_time: data.custom_start_time,
        custom_weekdays: data.custom_weekdays,
      };
    }
    return { scan_frequency: data.scan_frequency };
  };

  const createScanMutation = useMutation({
    // تغییر اصلی: تبدیل تابع به async برای مدیریت دو درخواست
    mutationFn: async (data: ScanFormData) => {
      // ۱. ابتدا اسکن را ایجاد می‌کنیم
      const scanResponse = await scansApi.createScan(data);
      const scanId = scanResponse.data.id;

      // ۲. سپس تاریخچه اسکن را برای گرفتن آخرین historyID فراخوانی می‌کنیم
      const historiesResponse = await ApiService.getList<{ id: number }[]>(
        `panel/scans/${scanId}/histories`
      );

      // اولین آیتم در لیست، آخرین تاریخچه است
      const historyId = historiesResponse.data.results[0]?.id;

      if (!historyId) {
        throw new Error("Could not retrieve scan history ID.");
      }

      // ۳. در صورت نیاز، زمان‌بندی را ایجاد می‌کنیم
      if (data.scan_frequency && data.scan_frequency !== "none") {
        const scheduleData = prepareScheduleData(data);
        await scansApi.createScanSchedule({ scan: scanId, ...scheduleData });
      }

      // ۴. مقادیر صحیح را برای استفاده در onSuccess برمی‌گردانیم
      return { scanId, historyId };
    },
    onSuccess: ({ scanId, historyId }) => handleSuccess(scanId, historyId),
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to create scan",
        severity: "error",
      });
    },
  });

  const updateScanMutation = useMutation({
    mutationFn: async ({
      id,
      scheduleId,
      data,
    }: {
      id: string;
      scheduleId?: string;
      data: Partial<ScanFormData>;
    }) => {
      const {
        scan_frequency,
        custom_start_time,
        custom_weekdays,
        ...scanData
      } = data;
      const scanUpdatePromise = scansApi.updateScan(id, scanData);

      let schedulePromise: Promise<any> = Promise.resolve();

      if (scan_frequency && scan_frequency !== "none") {
        const scheduleData = prepareScheduleData({
          scan_frequency,
          custom_start_time,
          custom_weekdays,
        });
        if (scheduleId) {
          schedulePromise = scansApi.updateScanSchedule(
            scheduleId,
            scheduleData
          );
        } else {
          schedulePromise = scansApi.createScanSchedule({
            scan: parseInt(id, 10),
            ...scheduleData,
          });
        }
      }

      const [scanResult] = await Promise.all([
        scanUpdatePromise,
        schedulePromise,
      ]);
      return scanResult;
    },
    onSuccess: (_, variables) => {
      const scanIdAsNumber = parseInt(variables.id, 10);

      queryClient.invalidateQueries({ queryKey: ["scans"] });
      queryClient.invalidateQueries({
        queryKey: ["scanDetails", scanIdAsNumber],
      });

      setSnackbar({
        open: true,
        message: "Scan updated successfully!",
        severity: "success",
      });
      if (onSuccess) {
        onSuccess();
      }
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || "Failed to update scan",
        severity: "error",
      });
    },
  });

  return {
    createScan: createScanMutation.mutate,
    updateScan: updateScanMutation.mutate,
    isCreating: createScanMutation.isPending,
    isUpdating: updateScanMutation.isPending,
  };
};
