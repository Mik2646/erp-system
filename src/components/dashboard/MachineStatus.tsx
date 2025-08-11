import { Wrench } from 'lucide-react';

const MachineStatus = ({ machines }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center mb-4">
        <Wrench className="h-5 w-5 text-purple-500 mr-2" />
        <h3 className="text-lg font-semibold">สถานะเครื่องจักร</h3>
      </div>
      
      <div className="space-y-4">
        {machines.map(machine => (
          <div key={machine.id} className={`border rounded-lg p-4 ${
            machine.status === 'running' ? 'bg-green-50 border-green-200' :
            machine.status === 'standby' ? 'bg-blue-50 border-blue-200' :
            'bg-red-50 border-red-200'
          }`}>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className={`font-medium ${
                  machine.status === 'running' ? 'text-green-900' :
                  machine.status === 'standby' ? 'text-blue-900' :
                  'text-red-900'
                }`}>
                  {machine.name}
                </h4>
                <p className={`text-sm ${
                  machine.status === 'running' ? 'text-green-700' :
                  machine.status === 'standby' ? 'text-blue-700' :
                  'text-red-700'
                }`}>
                  {machine.type}
                </p>
              </div>
              <div className="text-right">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  machine.status === 'running' ? 'bg-green-500 text-white' :
                  machine.status === 'standby' ? 'bg-blue-500 text-white' :
                  'bg-red-500 text-white'
                }`}>
                  {machine.status === 'running' ? 'ทำงาน' :
                   machine.status === 'standby' ? 'พร้อม' : 'บำรุงรักษา'}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-gray-600">ความเร็ว:</p>
                <p className="font-medium">{machine.speed}/{machine.maxSpeed} ม./นาที</p>
              </div>
              <div>
                <p className="text-gray-600">ประสิทธิภาพ:</p>
                <p className="font-medium">{machine.efficiency}%</p>
              </div>
              <div>
                <p className="text-gray-600">อุณหภูมิ:</p>
                <p className="font-medium">{machine.temperature}°C</p>
              </div>
              <div>
                <p className="text-gray-600">หยุดวันนี้:</p>
                <p className="font-medium">{machine.downTimeToday} นาที</p>
              </div>
            </div>

            {machine.status === 'running' && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>ประสิทธิภาพ</span>
                  <span>{machine.efficiency}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                    style={{width: `${machine.efficiency}%`}}
                  ></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MachineStatus;