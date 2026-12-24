package com.aimeetingboard.api.member;

import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

@Service
public class GithubUserService extends DefaultOAuth2UserService {
    private final  MemberService memberService;

    public GithubUserService(MemberService memberService) {
        this.memberService = memberService;
    }

    @Override
    public OAuth2User loadUser(OAuth2UserRequest request) {
        OAuth2User user = super.loadUser(request);
        Number githubId = user.getAttribute("id");
        String name = user.getAttribute("login");
        memberService.saveIfNew(githubId.longValue(), name);
        return user;
    }

}
