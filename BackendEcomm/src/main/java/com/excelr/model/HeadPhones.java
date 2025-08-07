package com.excelr.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class HeadPhones {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	private String name;
	private double cost;
	private String image;
	private int qty;
	public HeadPhones() {
		super();
		// TODO Auto-generated constructor stub
	}
	public HeadPhones(int id, String name, double cost, String image, int qty) {
		super();
		this.id = id;
		this.name = name;
		this.cost = cost;
		this.image = image;
		this.qty = qty;
	}
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public double getCost() {
		return cost;
	}
	public void setCost(double cost) {
		this.cost = cost;
	}
	public String getImage() {
		return image;
	}
	public void setImage(String image) {
		this.image = image;
	}
	public int getQty() {
		return qty;
	}
	public void setQty(int qty) {
		this.qty = qty;
	}
	@Override
	public String toString() {
		return "HeadPhones [id=" + id + ", name=" + name + ", cost=" + cost + ", image=" + image + ", qty=" + qty + "]";
	}
	
}
