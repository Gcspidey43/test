import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Camera, 
  UserCheck, 
  AlertCircle,
  CheckCircle,
  Upload
} from 'lucide-react';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const FaceKYC = () => {
  const [kycStatus, setKycStatus] = useState<'pending' | 'in-progress' | 'completed'>('pending');
  const [cameraActive, setCameraActive] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);

  const startKYC = () => {
    setKycStatus('in-progress');
    setCameraActive(true);
  };

  const capturePhoto = () => {
    // In a real app, this would capture from the camera
    console.log('Capturing photo...');
    // Simulate photo capture
    setTimeout(() => {
      setPhotos([...photos, new File([], 'photo.jpg')]);
    }, 1000);
  };

  const submitKYC = () => {
    // In a real app, this would submit to the backend
    console.log('Submitting KYC...');
    setTimeout(() => {
      setKycStatus('completed');
      setCameraActive(false);
    }, 2000);
  };

  const resetKYC = () => {
    setKycStatus('pending');
    setCameraActive(false);
    setPhotos([]);
  };

  return (
    <StudentPortalLayout title="Face KYC">
      <div className="space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Face KYC Registration</h2>
                <p className="text-gray-600">Complete your facial verification to enable attendance tracking</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge 
                  variant={kycStatus === 'completed' ? 'secondary' : kycStatus === 'in-progress' ? 'default' : 'outline'}
                  className="text-lg py-2 px-4"
                >
                  {kycStatus === 'completed' ? 'Completed' : kycStatus === 'in-progress' ? 'In Progress' : 'Pending'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {kycStatus === 'pending' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-yellow-600">
                <AlertCircle className="h-5 w-5 mr-2" />
                KYC Required
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Please complete your Face KYC to enable facial recognition attendance tracking. 
                This is a one-time process required for attendance verification.
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-yellow-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      <strong>Requirements:</strong> You'll need to take photos from multiple angles 
                      in a well-lit environment. Make sure your face is clearly visible.
                    </p>
                  </div>
                </div>
              </div>
              <Button onClick={startKYC} size="lg">
                <Camera className="h-4 w-4 mr-2" />
                Start Face KYC
              </Button>
            </CardContent>
          </Card>
        )}

        {kycStatus === 'in-progress' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-blue-600">
                <Camera className="h-5 w-5 mr-2" />
                Face Capture
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Camera Preview */}
                <div className="bg-gray-900 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
                  {cameraActive ? (
                    <div className="text-white text-center">
                      <div className="w-16 h-16 border-4 border-white rounded-full animate-ping mx-auto mb-4"></div>
                      <p>Camera Active - Position your face in the frame</p>
                    </div>
                  ) : (
                    <div className="text-gray-400 text-center">
                      <Camera className="h-16 w-16 mx-auto mb-4" />
                      <p>Camera Preview</p>
                    </div>
                  )}
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Capture Instructions</h3>
                  <ul className="space-y-2 text-gray-600 mb-6">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Position yourself in a well-lit area</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Remove any headwear or sunglasses</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Face the camera directly</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Capture images from multiple angles</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    <Button onClick={capturePhoto} disabled={!cameraActive}>
                      <Camera className="h-4 w-4 mr-2" />
                      Capture Photo
                    </Button>
                    <Button variant="outline" onClick={() => setCameraActive(!cameraActive)}>
                      {cameraActive ? 'Stop Camera' : 'Start Camera'}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Captured Photos */}
              {photos.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-4">Captured Photos ({photos.length}/5)</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                    {photos.map((_, index) => (
                      <div key={index} className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <UserCheck className="h-8 w-8 text-gray-500 mx-auto" />
                          <p className="text-xs text-gray-500 mt-1">Photo {index + 1}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {photos.length >= 3 && (
                    <div className="mt-6">
                      <Button onClick={submitKYC} size="lg" className="w-full sm:w-auto">
                        <Upload className="h-4 w-4 mr-2" />
                        Submit for Verification
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {kycStatus === 'completed' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-600">
                <CheckCircle className="h-5 w-5 mr-2" />
                KYC Completed Successfully
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Verification Complete!</h3>
                <p className="text-gray-600 mb-6">
                  Your Face KYC has been successfully completed. You can now use facial recognition 
                  for attendance tracking.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={() => window.location.href = '/student/attendance'}>
                    <UserCheck className="h-4 w-4 mr-2" />
                    View Attendance
                  </Button>
                  <Button variant="outline" onClick={resetKYC}>
                    <Camera className="h-4 w-4 mr-2" />
                    Retake KYC
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </StudentPortalLayout>
  );
};

export default FaceKYC;