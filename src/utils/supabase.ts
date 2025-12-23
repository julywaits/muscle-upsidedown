import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://nqwinxhmgsujgyxoamhv.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5xd2lueGhtZ3N1amd5eG9hbWh2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NDQ5NTgsImV4cCI6MjA4MTUyMDk1OH0.a3_0DuwOU5yT1ccUeQ-fPTQCwYrJrbjkQT6PsK3LSIw';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export function getDeviceId(): string {
  let deviceId = localStorage.getItem('muscle_matrix_device_id');
  if (!deviceId) {
    deviceId = 'device_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
    localStorage.setItem('muscle_matrix_device_id', deviceId);
  }
  return deviceId;
}

export async function saveToSupabase(data: any): Promise<boolean> {
  try {
    const deviceId = getDeviceId();
    const { error } = await supabase
      .from('muscle_data')
      .upsert({
        device_id: deviceId,
        data: data,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'device_id'
      });

    if (error) {
      console.error('保存失败:', error);
      localStorage.setItem('muscle_matrix_backup', JSON.stringify(data));
      return false;
    }
    
    localStorage.setItem('muscle_matrix_backup', JSON.stringify(data));
    return true;
  } catch (err) {
    console.error('Supabase 错误:', err);
    localStorage.setItem('muscle_matrix_backup', JSON.stringify(data));
    return false;
  }
}

export async function loadFromSupabase(): Promise<any | null> {
  try {
    const deviceId = getDeviceId();
    const { data, error } = await supabase
      .from('muscle_data')
      .select('*')
      .eq('device_id', deviceId)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error('加载失败:', error);
      const backup = localStorage.getItem('muscle_matrix_backup');
      return backup ? JSON.parse(backup) : null;
    }

    return data ? data.data : null;
  } catch (err) {
    console.error('Supabase 错误:', err);
    const backup = localStorage.getItem('muscle_matrix_backup');
    return backup ? JSON.parse(backup) : null;
  }
}
