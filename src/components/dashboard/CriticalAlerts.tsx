import { AlertTriangle } from 'lucide-react';

const CriticalAlerts = ({ notifications }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center mb-4">
        <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
        <h3 className="text-lg font-semibold">แจ้งเตือนวิกฤติ</h3>
      </div>
      
      <div className="space-y-3">
        {notifications.filter(n => n.type === 'critical' || n.type === 'warning').map(notification => (
          <div key={notification.id} className={`flex justify-between items-center p-4 rounded-lg border ${
            notification.type === 'critical' ? 'bg-red-50 border-red-200' : 'bg-yellow-50 border-yellow-200'
          }`}>
            <div>
              <p className={`font-medium ${
                notification.type === 'critical' ? 'text-red-800' : 'text-yellow-800'
              }`}>
                {notification.message}
              </p>
              <p className={`text-sm ${
                notification.type === 'critical' ? 'text-red-600' : 'text-yellow-600'
              }`}>
                {notification.time}
              </p>
            </div>
            <button className={`px-4 py-2 rounded text-sm font-medium ${
              notification.type === 'critical' ? 
              'bg-red-500 text-white hover:bg-red-600' : 
              'bg-yellow-500 text-white hover:bg-yellow-600'
            }`}>
              แก้ไข
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CriticalAlerts;