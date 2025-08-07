package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.model.HeadPhones;
import com.excelr.model.Laptops;
import com.excelr.model.Login;
import com.excelr.model.Mobiles;
import com.excelr.repository.HeadphonesRepo;
import com.excelr.repository.LaptopsRepo;
import com.excelr.repository.LoginRepo;
import com.excelr.repository.MobilesRepo;

@Service
public class ExcelrService {
	@Autowired
	private LaptopsRepo repo1;
	
	@Autowired
	private MobilesRepo repo2;
	
	@Autowired
	private HeadphonesRepo repo3;
	
	@Autowired
	private LoginRepo loginrepo;
	
	public List<Laptops> getAllLaptops(){
		return repo1.findAll();
	}
	
	
	public List<Mobiles> getAllMobiles(){
		return repo2.findAll();
	}
	
	public List<HeadPhones> getAllHeadphones(){
		return repo3.findAll();
	}
	
	public String deleteLaptop(int id) {
		repo1.deleteById(id);
		return "Laptop deleted";
	}
	
	public Laptops insertNewLaptop(Laptops laptops) {
		return repo1.save(laptops);
	}
	
	public Laptops updateLaptopById(int id, Laptops updatedLaptop) {
	    return repo1.findById(id).map(existingLaptop -> {
	        existingLaptop.setName(updatedLaptop.getName());
	        existingLaptop.setCost(updatedLaptop.getCost());
	        existingLaptop.setImage(updatedLaptop.getImage());
	        existingLaptop.setQty(updatedLaptop.getQty());
	        return repo1.save(existingLaptop);
	    }).orElse(null);
	}
	
	public Login performLogin(String username) {
		return loginrepo.findByUsername(username);
		
	}

}
