import { getContent } from './server/controllers/contentController.ts';
import { Request, Response } from 'express';

// Mock request and response objects
const mockReq = {
  query: {}
} as Request;

const mockRes = {
  json: (data: any) => {
    console.log('SUCCESS - Response data:', JSON.stringify(data, null, 2));
  },
  status: (code: number) => {
    console.log('Status code:', code);
    return mockRes;
  }
} as Response;

async function testGetContent() {
  try {
    console.log('Testing getContent function...');
    await getContent(mockReq, mockRes);
    console.log('getContent executed successfully');
  } catch (error: any) {
    console.error('Error in getContent:', error.message);
  }
}

testGetContent();