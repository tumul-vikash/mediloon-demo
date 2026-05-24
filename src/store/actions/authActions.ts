import * as Types from '../actionTypes';

export const loginUser = (email: string) => async (dispatch: any) => {
  dispatch({ type: Types.LOGIN_REQUEST });

  await new Promise<void>(resolve => setTimeout(() => resolve(), 800));

  dispatch({
    type: Types.LOGIN_SUCCESS,
    payload: {
      user: { name: 'Demo Candidate', email },
      token: 'jwt_mock_mediloon_candidate_token_2026',
    },
  });
};

export const logoutUser = () => ({
  type: Types.LOGOUT,
});
