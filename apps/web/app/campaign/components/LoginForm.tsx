'use client';

import { errorType, useAuthCustomer } from '@/services/hooks/auth/hook';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { IoEye, IoEyeOff } from 'react-icons/io5';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [campaignId, setCampaignId] = useState<string>('');
  const [campaignCode, setCampaignCode] = useState<string>('');
  const [visiblePassword, setVisiblePassword] = useState<boolean>(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect');

  useEffect(() => {
    const campaign = localStorage.getItem('currentCampaign');
    setCampaignCode(campaign ?? '');
    const campaignId = localStorage.getItem('campaignId');
    setCampaignId(campaignId ?? '');
  }, []);

  const {
    data,
    isSuccess,
    isPending,
    isError,
    error: respError,
    mutate,
  } = useAuthCustomer();


  const handleSubmit = () => {
    setError('');
    if (!email || !password) {
      setError('Enter email and password');
      return;
    }

    mutate({ email, password, campaignId });
  };

  useEffect(() => {
    if (isError) {
      const error = respError as unknown as errorType;
      const errorMsg = error.response.data.error;
      setError(errorMsg);
    } else if (isSuccess) {
      const currentCampaign = localStorage.getItem('currentCampaign');
      console.log('current', currentCampaign);
      
      const isSecure = window.location.protocol === 'https:';
      const cookieString = `max-age=86400; path=/; ${isSecure ? 'secure;' : ''}`;
      
      document.cookie = `customerToken=${data.accessToken}; ${cookieString}`;
      document.cookie = `tokenOwner=${campaignCode}; ${cookieString}`;

      if (redirectPath) {
        router.push(redirectPath);
      } else {
        router.push(`/campaign/${currentCampaign}`);
      }
    }
  }, [respError, isError, isSuccess, data, router, campaignCode, redirectPath]);

  return (
    <form className="form">
      <div className="flex-column">
        <label>Email </label>
      </div>
      <div className="inputForm">
        <svg
          height="20"
          viewBox="0 0 32 32"
          width="20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="Layer_3" data-name="Layer 3">
            <path d="m30.853 13.87a15 15 0 0 0 -29.729 4.082 15.1 15.1 0 0 0 12.876 12.918 15.6 15.6 0 0 0 2.016.13 14.85 14.85 0 0 0 7.715-2.145 1 1 0 1 0 -1.031-1.711 13.007 13.007 0 1 1 5.458-6.529 2.149 2.149 0 0 1 -4.158-.759v-10.856a1 1 0 0 0 -2 0v1.726a8 8 0 1 0 .2 10.325 4.135 4.135 0 0 0 7.83.274 15.2 15.2 0 0 0 .823-7.455zm-14.853 8.13a6 6 0 1 1 6-6 6.006 6.006 0 0 1 -6 6z"></path>
          </g>
        </svg>
        <input
          type="text"
          className="input"
          placeholder="Enter your Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </div>

      <div className="flex-column">
        <label>Password </label>
      </div>
      <div className="inputForm">
        <svg
          height="20"
          viewBox="-64 0 512 512"
          width="20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="m336 512h-288c-26.453125 0-48-21.523438-48-48v-224c0-26.476562 21.546875-48 48-48h288c26.453125 0 48 21.523438 48 48v224c0 26.476562-21.546875 48-48 48zm-288-288c-8.8125 0-16 7.167969-16 16v224c0 8.832031 7.1875 16 16 16h288c8.8125 0 16-7.167969 16-16v-224c0-8.832031-7.1875-16-16-16zm0 0"></path>
          <path d="m304 224c-8.832031 0-16-7.167969-16-16v-80c0-52.929688-43.070312-96-96-96s-96 43.070312-96 96v80c0 8.832031-7.167969 16-16 16s-16-7.167969-16-16v-80c0-70.59375 57.40625-128 128-128s128 57.40625 128 128v80c0 8.832031-7.167969 16-16 16zm0 0"></path>
        </svg>
        <input
          type={visiblePassword ? 'text' : 'password'}
          className="input"
          placeholder="Enter your Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <div onClick={() => setVisiblePassword(!visiblePassword)}>
          {!visiblePassword ? <IoEye /> : <IoEyeOff />}
        </div>
      </div>

      {error && <p className="text-red-600 text-lg">{error}</p>}

      <div className="flex-row">
        <div>
          <input type="checkbox" />
          <label>Remember me </label>
        </div>
        <span className="span">Forgot password?</span>
      </div>
      <button className="button-submit" type="button" onClick={handleSubmit}>
        {isPending ? 'Loading...' : 'Sign In'}
      </button>
      <p className="p">
        {"Don't have an account? "}
        <span className="span">
          <Link href={'/campaign/signup'}>Sign Up</Link>
        </span>
      </p>
    </form>
  );
};

export default LoginForm;
