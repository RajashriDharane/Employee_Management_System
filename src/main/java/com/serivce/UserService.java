package com.serivce;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dto.UserDTO;
import com.entity.User;
import com.repository.UserRepository;

@Service
public class UserService {
	@Autowired
	UserRepository uresp;
	public String registration(User u)
	{
		User existinguser=uresp.findByUsername(u.getUsername());
		if(existinguser==null)
		{
			uresp.save(u);
			return "Registration Successful";
		}
		else{
			return "This username already exists...Please try another username";
		}
	}
	public User login(UserDTO userdto)
	{
		
		User existinguser=uresp.findByUsername(userdto.getUsername());
		if(existinguser==null)
		{
			return null;
		}
		else {
			if(userdto.getPassword().equals(existinguser.getPassword()))
			{
				return existinguser;
			}
			else {
				return null;
			}
		}
	}

}
