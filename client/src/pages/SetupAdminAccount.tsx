import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SetupAdminAccount = () => {
  const [email, setEmail] = useState('admin@abc.com');
  const [password, setPassword] = useState('12345678');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const setupAdminAccount = async () => {
    setLoading(true);
    setMessage('');
    setError('');
    
    try {
      console.log('Setting up admin account...');
      
      // Sign up the admin user
      console.log('Creating admin account...');
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: 'Admin User',
            role: 'admin'
          }
        }
      });

      if (signUpError) {
        throw new Error('Error creating admin account: ' + signUpError.message);
      }
      
      console.log('Admin account created successfully');
      setMessage('Admin account created successfully. Waiting for confirmation...');

      // Wait for email confirmation (in a real app, you'd handle this differently)
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Get the current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('Error getting user: ' + (userError?.message || 'No user found'));
      }
      
      const userId = user.id;
      console.log('User ID:', userId);

      // Create user profile in users table
      console.log('Creating user profile...');
      const { data: userData, error: userError2 } = await supabase
        .from('users')
        .upsert({
          id: userId,
          name: 'Admin User',
          email: email,
          role: 'admin'
        }, {
          onConflict: 'id'
        });

      if (userError2) {
        console.error('Error creating user profile:', userError2.message);
        // If it's a duplicate key error, that's fine
        if (userError2.code !== '23505') {
          throw new Error('Error creating user profile: ' + userError2.message);
        }
      } else {
        console.log('User profile created successfully');
      }

      // Update user role to admin
      console.log('Updating user role to admin...');
      const { data: updateData, error: updateError } = await supabase
        .from('users')
        .update({ role: 'admin' })
        .eq('id', userId);

      if (updateError) {
        throw new Error('Error updating user role: ' + updateError.message);
      }

      console.log('User role updated to admin successfully');

      // Create admin profile
      console.log('Creating admin profile...');
      const { data: adminData, error: adminError } = await supabase
        .from('admins')
        .upsert({
          user_id: userId,
          privileges: ['manage_users', 'manage_roles', 'view_reports']
        }, {
          onConflict: 'user_id'
        });

      if (adminError) {
        console.error('Error creating admin profile:', adminError.message);
        // If it's a duplicate key error, that's fine
        if (adminError.code !== '23505') {
          throw new Error('Error creating admin profile: ' + adminError.message);
        }
      } else {
        console.log('Admin profile created successfully');
      }

      setMessage('Admin account setup completed successfully!');
      console.log('Admin account setup completed successfully!');
      
    } catch (err: any) {
      console.error('Setup error:', err);
      setError('Setup failed: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Setup Admin Account</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@abc.com"
                disabled={loading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="12345678"
                disabled={loading}
              />
            </div>
            
            {error && (
              <div className="text-red-500 text-sm p-2 bg-red-50 rounded">
                {error}
              </div>
            )}
            
            {message && (
              <div className="text-green-500 text-sm p-2 bg-green-50 rounded">
                {message}
              </div>
            )}
            
            <Button
              onClick={setupAdminAccount}
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Setting up...' : 'Setup Admin Account'}
            </Button>
            
            <div className="text-xs text-gray-500 mt-4">
              <p>After clicking "Setup Admin Account":</p>
              <ol className="list-decimal list-inside mt-2 space-y-1">
                <li>The admin account will be created</li>
                <li>User profile will be set up</li>
                <li>Admin privileges will be assigned</li>
                <li>You'll be able to access the admin dashboard</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SetupAdminAccount;