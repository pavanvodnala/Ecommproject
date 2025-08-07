package com.excelr.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.excelr.model.HeadPhones;
import com.excelr.model.Laptops;
import com.excelr.model.Login;
import com.excelr.model.Mobiles;
import com.excelr.service.ExcelrService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@CrossOrigin("*")

public class ExcelrContoller {
	@Autowired
	private ExcelrService service;
	@GetMapping("/laptops")
	public List<Laptops> allLaptops(){
		return service.getAllLaptops();
	}
	
	@GetMapping("/mobiles")
	public List<Mobiles> allMobiles(){
		return service.getAllMobiles();
	}
	
	@GetMapping("/headphones")
	public List<HeadPhones> allHeadphones(){
		return service.getAllHeadphones();
	}
	
	@DeleteMapping("/delete/{id}")
	public String deleteLaptopById(@PathVariable int id) {
		return service.deleteLaptop(id);
	}
	
	@PostMapping("/insert")
	public Laptops insertRecord(@RequestBody Laptops laptops) {
		return service.insertNewLaptop(laptops);
	}
	
	@PutMapping("/update/{id}")
	public Laptops updateRecord(@PathVariable int id, @RequestBody Laptops laptops) {
	  return service.updateLaptopById(id, laptops);
	}
	
	@PostMapping("/login")
	public String login(@RequestBody Login login) {
		Login loginResponse = service.performLogin(login.getUsername());
		if(loginResponse.getPassword().equals(login.getPassword())) {
			return "login success";
		}
		else {
			return "login failed";
		}
	}

}
